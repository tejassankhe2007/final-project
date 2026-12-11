import assert from 'node:assert/strict';
import http from 'node:http';
import { after, before, describe, it } from 'node:test';
import { createApp } from '../src/app.js';
import { InteractUpDatabase } from '../src/db/database.js';

let server: http.Server;
let baseUrl = '';
let studentToken = '';
let adminToken = '';
let offerRequestId = '';

describe('InteractUp Backend API & Auth Integration Tests', () => {
  before(async () => {
    const db = new InteractUpDatabase(':memory:');
    const app = createApp(db);
    await new Promise<void>((resolve) => {
      server = app.listen(0, () => {
        const addr = server.address();
        if (addr && typeof addr === 'object') {
          baseUrl = `http://127.0.0.1:${addr.port}`;
        }
        resolve();
      });
    });
  });

  after(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  });

  it('returns public InteractUp campus data without leaking emails', async () => {
    const res = await fetch(`${baseUrl}/api/public-data`);
    assert.equal(res.status, 200);
    const json = (await res.json()) as { ok: boolean; data: { committeeMembers: Array<Record<string, unknown>>; leaderboard: unknown[] } };
    assert.equal(json.ok, true);
    assert.ok(json.data.committeeMembers.length >= 16);
    assert.ok(json.data.leaderboard.length >= 11);
    assert.equal(json.data.committeeMembers[0].email, undefined);
  });

  it('registers a new student account, logs in, and rejects unauthenticated portal access', async () => {
    const unauth = await fetch(`${baseUrl}/api/portal-data`);
    assert.equal(unauth.status, 401);

    const signupRes = await fetch(`${baseUrl}/api/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test Builder',
        email: 'builder@interactup.in',
        password: 'Password123',
      }),
    });
    assert.equal(signupRes.status, 201);
    const signupJson = (await signupRes.json()) as { ok: boolean; token: string; user: { role: string } };
    assert.equal(signupJson.ok, true);
    assert.equal(signupJson.user.role, 'member');
    studentToken = signupJson.token;

    const portalRes = await fetch(`${baseUrl}/api/portal-data`, {
      headers: { Authorization: `Bearer ${studentToken}` },
    });
    assert.equal(portalRes.status, 200);
  });

  it('forbids member role from calling admin endpoints', async () => {
    const res = await fetch(`${baseUrl}/api/admin/action`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${studentToken}`,
      },
      body: JSON.stringify({ type: 'add_member', payload: { name: 'Hacker', points: 9999 } }),
    });
    assert.equal(res.status, 403);
  });

  it('rejects duplicate signup and invalid member and quiz payloads', async () => {
    const duplicate = await fetch(`${baseUrl}/api/auth/signup`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Test Builder', email: 'builder@interactup.in', password: 'Password123' }),
    });
    assert.equal(duplicate.status, 409);
    const badQuiz = await fetch(`${baseUrl}/api/quizzes/submit`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ quizType: '', score: 'x', total: 0 }),
    });
    assert.equal(badQuiz.status, 400);
    const badAction = await fetch(`${baseUrl}/api/member-action`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${studentToken}` },
      body: JSON.stringify({ action: 'unknown' }),
    });
    assert.equal(badAction.status, 400);
  });

  it('records member ratings, offer requests, teammate task claims and streak updates', async () => {
    const rating = await fetch(`${baseUrl}/api/member-action`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${studentToken}` },
      body: JSON.stringify({ action: 'peer_rating', targetMember: 'Megha', projectName: 'Test Project', stars: 5, description: 'Great work' }),
    });
    assert.equal(rating.status, 200);
    const offer = await fetch(`${baseUrl}/api/member-action`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${studentToken}` },
      body: JSON.stringify({ action: 'offer_letter_request' }),
    });
    assert.equal(offer.status, 200);
    const offerJson = await offer.json() as { data: { offerLetterRequests: Array<{ id: string }> } };
    offerRequestId = offerJson.data.offerLetterRequests[0].id;
    const claim = await fetch(`${baseUrl}/api/member-action`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${studentToken}` },
      body: JSON.stringify({ action: 'claim_task', taskId: 'task-1794330689740', teammateName: 'Teammate Builder' }),
    });
    assert.equal(claim.status, 200);
    const claimJson = await claim.json() as { data: { appreciationTasks: Array<{ claims: Array<{ teammateName: string | null }> }> } };
    assert.equal(claimJson.data.appreciationTasks[0].claims[0].teammateName, 'Teammate Builder');
    const streak = await fetch(`${baseUrl}/api/member-action`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${studentToken}` },
      body: JSON.stringify({ action: 'update_streak', streak: 7 }),
    });
    assert.equal(streak.status, 200);
    const me = await fetch(`${baseUrl}/api/auth/me`, { headers: { Authorization: `Bearer ${studentToken}` } });
    assert.equal((await me.json() as { user: { streak: number } }).user.streak, 7);
  });

  it('persists quiz submissions and event registrations', async () => {
    const quizRes = await fetch(`${baseUrl}/api/quizzes/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${studentToken}`,
      },
      body: JSON.stringify({
        quizType: 'readiness-5q',
        score: 4,
        total: 5,
        details: { durationSec: 38 },
      }),
    });
    assert.equal(quizRes.status, 201);

    const eventRes = await fetch(`${baseUrl}/api/events/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${studentToken}`,
      },
      body: JSON.stringify({
        eventId: 'debate-impromptu',
        eventTitle: 'Impromptu Debates & Stage Presence',
      }),
    });
    assert.equal(eventRes.status, 201);
    const pitchRes = await fetch(`${baseUrl}/api/startup/pitches`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${studentToken}` },
      body: JSON.stringify({ name: 'CampusFlow', lookingFor: 'Product designer' }),
    });
    assert.equal(pitchRes.status, 201);
    const missingApi = await fetch(`${baseUrl}/api/not-a-real-route`);
    assert.equal(missingApi.status, 404);
    assert.equal((await missingApi.json() as { ok: boolean }).ok, false);
  });

  it('allows admin login and persists admin mutations', async () => {
    const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'admin@interactup.in',
        password: process.env.ADMIN_PASSWORD || 'InteractUpAdmin#2026',
      }),
    });
    assert.equal(loginRes.status, 200);
    const loginJson = (await loginRes.json()) as { ok: boolean; token: string; user: { role: string } };
    assert.equal(loginJson.user.role, 'admin');
    adminToken = loginJson.token;

    const actionRes = await fetch(`${baseUrl}/api/admin/action`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        type: 'issue_appreciation',
        payload: { memberName: 'Test Builder', points: 40, reason: 'Winner of Sunday JAM' },
      }),
    });
    assert.equal(actionRes.status, 200);
    const actionJson = (await actionRes.json()) as {
      ok: boolean;
      data: { leaderboard: Array<{ name: string; points: number }> };
    };
    const member = actionJson.data.leaderboard.find((m) => m.name === 'Test Builder');
    assert.equal(member?.points, 50); // 10 initial + 40 appreciation

    const warning = await fetch(`${baseUrl}/api/admin/action`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({ type: 'issue_warning', payload: { memberName: 'Test Builder', category: 'Conduct', reason: 'Test warning' } }),
    });
    assert.equal(warning.status, 200);
    const resolve = await fetch(`${baseUrl}/api/admin/action`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({ type: 'resolve_offer_letter', payload: { id: offerRequestId, status: 'approved' } }),
    });
    assert.equal(resolve.status, 200);
    const adminPortal = await fetch(`${baseUrl}/api/portal-data`, { headers: { Authorization: `Bearer ${adminToken}` } });
    const portalJson = await adminPortal.json() as { users: unknown[]; quizHistory: unknown[]; eventRegistrations: unknown[]; data: { warnings: unknown[]; offerLetterRequests: Array<{ status: string }> } };
    assert.ok(portalJson.users.length >= 2);
    assert.ok(portalJson.quizHistory.length >= 1);
    assert.ok(portalJson.eventRegistrations.length >= 1);
    assert.ok(portalJson.data.warnings.length >= 1);
    assert.equal(portalJson.data.offerLetterRequests[0].status, 'approved');

    const save = await fetch(`${baseUrl}/api/admin-save`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({ data: { leaderboard: 'invalid', committeeMembers: [] } }),
    });
    assert.equal(save.status, 400);
    const portalData = portalJson.data;
    const saveValid = await fetch(`${baseUrl}/api/admin-save`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({ data: portalData }),
    });
    assert.equal(saveValid.status, 200);
    const provision = await fetch(`${baseUrl}/api/admin-set-member-password`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({ email: 'provisioned@interactup.in', password: 'SafePassword123', displayName: 'Provisioned Member' }),
    });
    assert.equal(provision.status, 200);
    const newLogin = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'provisioned@interactup.in', password: 'SafePassword123' }),
    });
    assert.equal(newLogin.status, 200);
  });
});
