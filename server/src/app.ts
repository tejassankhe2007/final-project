import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { InteractUpDatabase } from './db/database.js';
import {
  AuthenticatedRequest,
  createAuthMiddleware,
  getJwtSecret,
  signAuthToken,
} from './middleware/auth.js';
import { verifyPassword } from './db/database.js';
import { TeamDataPayload } from './db/seedData.js';

export function createApp(db: InteractUpDatabase) {
  if (process.env.NODE_ENV === 'production') getJwtSecret();
  const app = express();
  const { optionalAuth, requireAuth, requireAdmin } = createAuthMiddleware(db);

  app.use(
    helmet({
      contentSecurityPolicy: false,
    })
  );
  app.use(
    cors({
      origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : true,
      credentials: true,
    })
  );
  app.use(express.json({ limit: '2mb' }));

  const authAttempts = new Map<string, { count: number; resetAt: number }>();
  app.use('/api/auth', (req, res, next) => {
    if (req.method !== 'POST' || !['/login', '/signup'].includes(req.path)) return next();
    const key = `${req.ip}:${req.path}`;
    const now = Date.now();
    const current = authAttempts.get(key);
    if (!current || current.resetAt <= now) {
      authAttempts.set(key, { count: 1, resetAt: now + 15 * 60 * 1000 });
      return next();
    }
    if (current.count >= 10) {
      res.status(429).json({ ok: false, error: 'Too many attempts. Please try again later.' });
      return;
    }
    current.count += 1;
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'interactup-3d-campus', timestamp: new Date().toISOString() });
  });

  // Public data endpoint preserving interactup.in /api/public-data contract
  app.get('/api/public-data', (_req, res) => {
    const data = db.getTeamData();
    const sanitizedCommittee = data.committeeMembers.map(({ email: _e, ...rest }) => rest);
    res.json({
      ok: true,
      data: {
        ...data,
        committeeMembers: sanitizedCommittee,
        offerLetterRequests: [],
        demerits: [],
        warnings: [],
      },
    });
  });

  // Authentication Routes
  app.post('/api/auth/signup', (req, res) => {
    const { name, email, password } = req.body || {};
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      res.status(400).json({ ok: false, error: 'Name must be at least 2 characters.' });
      return;
    }
    if (!email || typeof email !== 'string' || !email.includes('@')) {
      res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
      return;
    }
    if (!password || typeof password !== 'string' || password.length < 6) {
      res.status(400).json({ ok: false, error: 'Password must be at least 6 characters.' });
      return;
    }
    if (db.findUserByEmail(email)) {
      res.status(409).json({ ok: false, error: 'An account with this email already exists.' });
      return;
    }

    const user = db.createUser({ name, email, password, role: 'member' });
    const team = db.getTeamData();
    if (!team.leaderboard.some((m) => m.name.toLowerCase() === user.name.toLowerCase())) {
      team.leaderboard.push({ id: `mem-${Date.now()}`, name: user.name, points: 10 });
      db.saveTeamData(team);
    }

    const token = signAuthToken({
      userId: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
    });

    res.status(201).json({
      ok: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        tenure: user.tenure,
        streak: user.streak,
      },
    });
  });

  app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body || {};
    if (!email || !password) {
      res.status(400).json({ ok: false, error: 'Email and password are required.' });
      return;
    }
    const user = db.findUserByEmail(String(email));
    if (!user || !verifyPassword(String(password), user.password_hash)) {
      res.status(401).json({ ok: false, error: 'Invalid email or password.' });
      return;
    }
    const token = signAuthToken({
      userId: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
    });
    res.json({
      ok: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        tenure: user.tenure,
        streak: user.streak,
      },
    });
  });

  app.post('/api/auth/logout', (_req, res) => {
    res.json({ ok: true });
  });

  app.get('/api/auth/me', requireAuth, (req: AuthenticatedRequest, res) => {
    const fresh = db.findUserById(req.user!.userId)!;
    res.json({
      ok: true,
      user: {
        id: fresh.id,
        name: fresh.name,
        email: fresh.email,
        role: fresh.role,
        tenure: fresh.tenure,
        streak: fresh.streak,
      },
    });
  });

  // Portal Data (Authenticated Member or Admin)
  app.get('/api/portal-data', requireAuth, (req: AuthenticatedRequest, res) => {
    const data = db.getTeamData();
    const user = db.findUserById(req.user!.userId)!;
    const quizHistory = db.getQuizHistory(user.role === 'admin' ? null : user.id);
    const eventRegistrations = db.listEventRegistrations(user.role === 'admin' ? null : user.id);
    const portalData = user.role === 'admin' ? data : {
      ...data,
      demerits: data.demerits.filter((item) => item.memberName.toLowerCase() === user.name.toLowerCase()),
      warnings: data.warnings.filter((item) => item.memberName.toLowerCase() === user.name.toLowerCase()),
      offerLetterRequests: data.offerLetterRequests.filter((item) => item.memberName.toLowerCase() === user.name.toLowerCase()),
    };

    res.json({
      ok: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        tenure: user.tenure,
        streak: user.streak,
      },
      data: portalData,
      quizHistory,
      eventRegistrations,
      users: user.role === 'admin' ? db.listUsersPublic() : undefined,
    });
  });

  // Member Actions (preserving /api/member-action)
  app.post('/api/member-action', requireAuth, (req: AuthenticatedRequest, res) => {
    const { action } = req.body || {};
    const data = db.getTeamData();
    const user = req.user!;
    const today = new Date().toLocaleDateString('en-GB');

    if (action === 'peer_rating') {
      const { targetMember, projectName, stars, description } = req.body;
      if (!targetMember || !projectName || !stars) {
        res.status(400).json({ ok: false, error: 'Missing peer rating fields.' });
        return;
      }
      data.peerRatings.unshift({
        id: `rate-${crypto.randomUUID()}`,
        fromMember: user.name,
        targetMember: String(targetMember),
        projectName: String(projectName),
        stars: Math.min(5, Math.max(1, Number(stars))),
        description: String(description || ''),
        createdAt: today,
      });
      db.saveTeamData(data);
      res.json({ ok: true, data });
      return;
    }

    if (action === 'offer_letter_request') {
      const email = String(req.body.email || user.email);
      const already = data.offerLetterRequests.some(
        (r) => r.memberName.toLowerCase() === user.name.toLowerCase() && r.status === 'pending'
      );
      if (!already) {
        data.offerLetterRequests.unshift({
          id: `olr-${crypto.randomUUID()}`,
          memberName: user.name,
          email,
          status: 'pending',
          requestedAt: today,
        });
        db.saveTeamData(data);
      }
      res.json({ ok: true, data });
      return;
    }

    if (action === 'claim_task') {
      const { taskId, teammateName } = req.body;
      const task = data.appreciationTasks.find((t) => t.id === taskId);
      if (!task) {
        res.status(404).json({ ok: false, error: 'Task not found.' });
        return;
      }
      if (!task.allowTeam && teammateName) {
        res.status(400).json({ ok: false, error: 'This task does not allow teammates.' });
        return;
      }
      task.claims.push({
        id: `claim-${crypto.randomUUID()}`,
        memberId: user.userId,
        memberName: user.name,
        teammateName: teammateName ? String(teammateName) : null,
        teammateStatus: teammateName ? 'pending' : 'none',
        isAllotted: false,
        claimedAt: new Date().toLocaleString(),
      });
      db.saveTeamData(data);
      res.json({ ok: true, data });
      return;
    }

    if (action === 'update_streak') {
      const streak = Number(req.body.streak);
      if (!Number.isInteger(streak) || streak < 0 || streak > 100000) {
        res.status(400).json({ ok: false, error: 'Streak must be a non-negative whole number.' });
        return;
      }
      db.updateUserStreak(user.userId, streak);
      res.json({ ok: true, data, streak });
      return;
    }

    res.status(400).json({ ok: false, error: 'Unsupported member action.' });
  });

  // Quiz & Speak Booth Persistence
  app.post('/api/quizzes/submit', optionalAuth, (req: AuthenticatedRequest, res) => {
    const { quizType, score, total, details } = req.body || {};
    if (!quizType || typeof score !== 'number' || typeof total !== 'number') {
      res.status(400).json({ ok: false, error: 'Invalid quiz payload.' });
      return;
    }
    const saved = db.saveQuizResult({
      userId: req.user?.userId ?? null,
      userEmail: req.user?.email ?? null,
      quizType: String(quizType),
      score,
      total,
      details,
    });
    res.status(201).json({ ok: true, ...saved });
  });

  app.get('/api/quizzes/history', requireAuth, (req: AuthenticatedRequest, res) => {
    res.json({ ok: true, history: db.getQuizHistory(req.user!.userId) });
  });

  // Event Registration Persistence
  app.post('/api/events/register', optionalAuth, (req: AuthenticatedRequest, res) => {
    const { eventId, eventTitle, name, email } = req.body || {};
    const finalName = String(name || req.user?.name || '').trim();
    const finalEmail = String(email || req.user?.email || '').trim();
    if (!eventId || !eventTitle || !finalName || !finalEmail.includes('@')) {
      res.status(400).json({ ok: false, error: 'Event, name, and valid email are required.' });
      return;
    }
    const saved = db.saveEventRegistration({
      eventId: String(eventId),
      eventTitle: String(eventTitle),
      userId: req.user?.userId ?? null,
      name: finalName,
      email: finalEmail,
    });
    res.status(201).json({ ok: true, ...saved });
  });

  app.post('/api/startup/pitches', optionalAuth, (req: AuthenticatedRequest, res) => {
    const name = String(req.body?.name || '').trim();
    const lookingFor = String(req.body?.lookingFor || '').trim();
    if (!name || name.length > 200 || !lookingFor || lookingFor.length > 500) {
      res.status(400).json({ ok: false, error: 'A project outline and skills needed are required.' });
      return;
    }
    const saved = db.saveStartupPitch({ userId: req.user?.userId, name, lookingFor });
    res.status(201).json({ ok: true, ...saved });
  });

  // Admin APIs (strictly guarded by requireAdmin)
  app.post('/api/admin-save', requireAdmin, (req: AuthenticatedRequest, res) => {
    const incoming = req.body?.data as TeamDataPayload | undefined;
    if (!incoming || !Array.isArray(incoming.leaderboard) || !Array.isArray(incoming.committeeMembers)) {
      res.status(400).json({ ok: false, error: 'Invalid team_data payload.' });
      return;
    }
    db.saveTeamData(incoming);
    res.json({ ok: true });
  });

  app.post('/api/admin-set-member-password', requireAdmin, (req: AuthenticatedRequest, res) => {
    const { email, password, displayName } = req.body || {};
    if (!email || !password || String(password).length < 6) {
      res.status(400).json({ ok: false, error: 'Valid email and password (>= 6 chars) required.' });
      return;
    }
    const mode = db.updateUserPassword(String(email), String(password), displayName ? String(displayName) : undefined);
    res.json({ ok: true, mode });
  });

  app.post('/api/admin/action', requireAdmin, (req: AuthenticatedRequest, res) => {
    const { type, payload } = req.body || {};
    const data = db.getTeamData();
    const today = new Date().toLocaleDateString('en-GB');

    const adjustMemberPoints = (memberName: string, delta: number) => {
      const existing = data.leaderboard.find(
        (m) => m.name.toLowerCase() === memberName.toLowerCase()
      );
      if (existing) {
        existing.points = Math.max(0, existing.points + delta);
      } else {
        data.leaderboard.push({
          id: `mem-${Date.now()}`,
          name: memberName,
          points: Math.max(0, delta),
        });
      }
    };

    switch (type) {
      case 'add_member': {
        adjustMemberPoints(String(payload.name), Number(payload.points || 0));
        break;
      }
      case 'issue_appreciation': {
        const pts = Math.max(1, Number(payload.points || 10));
        const name = String(payload.memberName);
        adjustMemberPoints(name, pts);
        data.appreciations.unshift({
          id: `appr-${crypto.randomUUID()}`,
          memberName: name,
          points: pts,
          reason: String(payload.reason || 'Community Appreciation'),
          createdAt: today,
        });
        break;
      }
      case 'issue_demerit': {
        const pts = Math.max(1, Number(payload.points || 5));
        const name = String(payload.memberName);
        adjustMemberPoints(name, -pts);
        data.demerits.unshift({
          id: `dem-${crypto.randomUUID()}`,
          memberName: name,
          points: pts,
          reason: String(payload.reason || 'Accountability Violation'),
          createdAt: today,
        });
        break;
      }
      case 'issue_warning': {
        data.warnings.unshift({
          id: `warn-${crypto.randomUUID()}`,
          memberName: String(payload.memberName),
          category: String(payload.category || 'Conduct'),
          reason: String(payload.reason || ''),
          createdAt: today,
        });
        break;
      }
      case 'create_task': {
        data.appreciationTasks.unshift({
          id: `task-${crypto.randomUUID()}`,
          title: String(payload.title),
          desc: String(payload.desc || ''),
          points: Number(payload.points || 25),
          allowTeam: Boolean(payload.allowTeam),
          status: 'open',
          createdAt: today,
          claims: [],
        });
        break;
      }
      case 'award_claim': {
        const task = data.appreciationTasks.find((t) => t.id === payload.taskId);
        const claim = task?.claims.find((c) => c.id === payload.claimId);
        if (task && claim && !claim.isAllotted) {
          claim.isAllotted = true;
          task.status = 'allotted';
          adjustMemberPoints(claim.memberName, task.points);
          data.appreciations.unshift({
            id: `appr-${crypto.randomUUID()}`,
            memberName: claim.memberName,
            points: task.points,
            reason: `Completed Task: ${task.title}`,
            createdAt: today,
          });
        }
        break;
      }
      case 'add_committee': {
        data.committeeMembers.push({
          id: `comm-${crypto.randomUUID()}`,
          name: String(payload.name),
          tenure: String(payload.tenure || data.tenures[0]),
          trait: String(payload.trait || 'Core Catalyst'),
          desc: String(payload.desc || 'Core Member'),
        });
        if (payload.tenure && !data.tenures.includes(String(payload.tenure))) {
          data.tenures.unshift(String(payload.tenure));
        }
        break;
      }
      case 'delete_committee': {
        data.committeeMembers = data.committeeMembers.filter((c) => c.id !== payload.id);
        break;
      }
      case 'add_event': {
        data.competitions.unshift({
          id: `event-${crypto.randomUUID()}`,
          title: String(payload.title),
          badge: String(payload.badge || 'Active Competition'),
          desc: String(payload.desc || ''),
          link: String(payload.link || 'https://interactup.in'),
          template: (payload.template as 'speaking' | 'casing' | 'wellness') || 'speaking',
        });
        break;
      }
      case 'delete_event': {
        data.competitions = data.competitions.filter((e) => e.id !== payload.id);
        break;
      }
      case 'resolve_offer_letter': {
        const reqItem = data.offerLetterRequests.find((r) => r.id === payload.id);
        if (reqItem) reqItem.status = payload.status === 'approved' ? 'approved' : 'rejected';
        break;
      }
      case 'update_vault': {
        data.vaultContent = { ...data.vaultContent, ...payload };
        break;
      }
      default:
        res.status(400).json({ ok: false, error: 'Unknown admin action.' });
        return;
    }

    db.saveTeamData(data);
    res.json({ ok: true, data });
  });

  // Serve built client static assets when available (single-server production deployment)
  const clientDist = path.resolve(process.cwd(), '..', 'client', 'dist');
  const altClientDist = path.resolve(process.cwd(), 'client', 'dist');
  const staticDir = fs.existsSync(clientDist)
    ? clientDist
    : fs.existsSync(altClientDist)
    ? altClientDist
    : null;

  if (staticDir) {
    app.use(express.static(staticDir));
    app.use('/api', (_req, res) => {
      res.status(404).json({ ok: false, error: 'API endpoint not found.' });
    });
    app.get('*', (_req, res) => {
      res.sendFile(path.join(staticDir, 'index.html'));
    });
  }

  app.use('/api', (_req, res) => {
    res.status(404).json({ ok: false, error: 'API endpoint not found.' });
  });

  return app;
}
