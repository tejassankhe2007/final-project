import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { INITIAL_TEAM_DATA, TeamDataPayload } from './seedData.js';

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  role: 'member' | 'admin';
  tenure: string;
  committee_id: string | null;
  streak: number;
  created_at: string;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, keyHex] = stored.split(':');
  if (!salt || !keyHex) return false;
  const keyBuf = Buffer.from(keyHex, 'hex');
  const derived = crypto.scryptSync(password, salt, 64);
  if (keyBuf.length !== derived.length) return false;
  return crypto.timingSafeEqual(keyBuf, derived);
}

export class InteractUpDatabase {
  public db: DatabaseSync;

  constructor(dbPath?: string) {
    const resolved =
      dbPath ||
      process.env.DATABASE_PATH ||
      path.resolve(process.cwd(), 'data', 'interactup.db');

    if (resolved !== ':memory:') {
      fs.mkdirSync(path.dirname(resolved), { recursive: true });
    }

    this.db = new DatabaseSync(resolved);
    this.initSchema();
    this.seedDefaults();
  }

  private initSchema(): void {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT 'member',
        tenure TEXT NOT NULL DEFAULT 'Tenure 2026 - 2027',
        committee_id TEXT,
        streak INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS app_state (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS quiz_results (
        id TEXT PRIMARY KEY,
        user_id TEXT,
        user_email TEXT,
        quiz_type TEXT NOT NULL,
        score INTEGER NOT NULL,
        total INTEGER NOT NULL,
        details_json TEXT NOT NULL,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS event_registrations (
        id TEXT PRIMARY KEY,
        event_id TEXT NOT NULL,
        event_title TEXT NOT NULL,
        user_id TEXT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS startup_pitches (
        id TEXT PRIMARY KEY,
        user_id TEXT,
        name TEXT NOT NULL,
        looking_for TEXT NOT NULL,
        created_at TEXT NOT NULL
      );
    `);
  }

  private seedDefaults(): void {
    const now = new Date().toISOString();
    if (process.env.NODE_ENV === 'production' && (!process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD.length < 12 || process.env.ADMIN_PASSWORD === 'InteractUpAdmin#2026')) {
      throw new Error('Set a unique ADMIN_PASSWORD with at least 12 characters in production.');
    }

    const existingTeam = this.db
      .prepare('SELECT key FROM app_state WHERE key = ?')
      .get('team_data');
    if (!existingTeam) {
      this.db
        .prepare('INSERT INTO app_state (key, value, updated_at) VALUES (?, ?, ?)')
        .run('team_data', JSON.stringify(INITIAL_TEAM_DATA), now);
    }

    const adminEmail = (process.env.ADMIN_EMAIL || 'admin@interactup.in').toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD || 'InteractUpAdmin#2026';
    const existingAdmin = this.db
      .prepare('SELECT id FROM users WHERE email = ?')
      .get(adminEmail);

    if (!existingAdmin) {
      this.db
        .prepare(
          'INSERT INTO users (id, name, email, password_hash, role, tenure, committee_id, streak, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
        )
        .run(
          'user-admin-root',
          'InteractUp Master Admin',
          adminEmail,
          hashPassword(adminPassword),
          'admin',
          'Tenure 2026 - 2027',
          null,
          12,
          now
        );
    }

    if (process.env.NODE_ENV === 'production') return;

    const demoMemberEmail = 'megha@interactup.in';
    const existingDemo = this.db
      .prepare('SELECT id FROM users WHERE email = ?')
      .get(demoMemberEmail);
    if (!existingDemo) {
      this.db
        .prepare(
          'INSERT INTO users (id, name, email, password_hash, role, tenure, committee_id, streak, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
        )
        .run(
          'user-member-megha',
          'Megha',
          demoMemberEmail,
          hashPassword(process.env.DEMO_MEMBER_PASSWORD || 'Member#2026'),
          'member',
          'Tenure 2026 - 2027',
          'comm-megha',
          5,
          now
        );
    }
  }

  public getTeamData(): TeamDataPayload {
    const row = this.db
      .prepare('SELECT value FROM app_state WHERE key = ?')
      .get('team_data') as { value: string } | undefined;
    if (!row) return JSON.parse(JSON.stringify(INITIAL_TEAM_DATA)) as TeamDataPayload;
    return JSON.parse(row.value) as TeamDataPayload;
  }

  public saveTeamData(data: TeamDataPayload): void {
    const now = new Date().toISOString();
    this.db
      .prepare(
        `INSERT INTO app_state (key, value, updated_at) VALUES (?, ?, ?)
         ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`
      )
      .run('team_data', JSON.stringify(data), now);
  }

  public findUserByEmail(email: string): UserRecord | undefined {
    return this.db
      .prepare('SELECT * FROM users WHERE email = ?')
      .get(email.toLowerCase()) as UserRecord | undefined;
  }

  public findUserById(id: string): UserRecord | undefined {
    return this.db
      .prepare('SELECT * FROM users WHERE id = ?')
      .get(id) as UserRecord | undefined;
  }

  public updateUserStreak(userId: string, streak: number): void {
    this.db.prepare('UPDATE users SET streak = ? WHERE id = ?').run(streak, userId);
  }

  public saveStartupPitch(params: { userId?: string | null; name: string; lookingFor: string }) {
    const id = `pitch-${crypto.randomUUID()}`;
    const createdAt = new Date().toISOString();
    this.db.prepare('INSERT INTO startup_pitches (id, user_id, name, looking_for, created_at) VALUES (?, ?, ?, ?, ?)')
      .run(id, params.userId || null, params.name, params.lookingFor, createdAt);
    return { id, createdAt };
  }

  public listStartupPitches() {
    return this.db.prepare('SELECT id, user_id, name, looking_for, created_at FROM startup_pitches ORDER BY created_at DESC').all();
  }

  public createUser(params: {
    name: string;
    email: string;
    password: string;
    role?: 'member' | 'admin';
    tenure?: string;
    committeeId?: string | null;
  }): UserRecord {
    const id = `user-${crypto.randomUUID()}`;
    const now = new Date().toISOString();
    const role = params.role || 'member';
    const tenure = params.tenure || 'Tenure 2026 - 2027';
    const cleanEmail = params.email.trim().toLowerCase();

    this.db
      .prepare(
        'INSERT INTO users (id, name, email, password_hash, role, tenure, committee_id, streak, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
      )
      .run(
        id,
        params.name.trim(),
        cleanEmail,
        hashPassword(params.password),
        role,
        tenure,
        params.committeeId ?? null,
        1,
        now
      );

    return this.findUserById(id)!;
  }

  public updateUserPassword(email: string, newPassword: string, displayName?: string): 'created' | 'updated' {
    const cleanEmail = email.trim().toLowerCase();
    const existing = this.findUserByEmail(cleanEmail);
    if (existing) {
      this.db
        .prepare('UPDATE users SET password_hash = ?, name = COALESCE(?, name) WHERE id = ?')
        .run(hashPassword(newPassword), displayName || null, existing.id);
      return 'updated';
    }
    this.createUser({
      name: displayName || cleanEmail.split('@')[0],
      email: cleanEmail,
      password: newPassword,
      role: 'member',
    });
    return 'created';
  }

  public listUsersPublic() {
    return this.db
      .prepare('SELECT id, name, email, role, tenure, committee_id, streak, created_at FROM users ORDER BY created_at DESC')
      .all();
  }

  public saveQuizResult(params: {
    userId?: string | null;
    userEmail?: string | null;
    quizType: string;
    score: number;
    total: number;
    details: unknown;
  }) {
    const id = `quiz-${crypto.randomUUID()}`;
    const now = new Date().toISOString();
    this.db
      .prepare(
        'INSERT INTO quiz_results (id, user_id, user_email, quiz_type, score, total, details_json, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
      )
      .run(
        id,
        params.userId ?? null,
        params.userEmail ?? null,
        params.quizType,
        params.score,
        params.total,
        JSON.stringify(params.details ?? {}),
        now
      );
    return { id, createdAt: now };
  }

  public getQuizHistory(userId?: string | null) {
    if (userId) {
      return this.db
        .prepare('SELECT id, quiz_type, score, total, details_json, created_at FROM quiz_results WHERE user_id = ? ORDER BY created_at DESC LIMIT 20')
        .all(userId);
    }
    return this.db
      .prepare('SELECT id, quiz_type, score, total, details_json, created_at FROM quiz_results ORDER BY created_at DESC LIMIT 20')
      .all();
  }

  public saveEventRegistration(params: {
    eventId: string;
    eventTitle: string;
    userId?: string | null;
    name: string;
    email: string;
  }) {
    const id = `reg-${crypto.randomUUID()}`;
    const now = new Date().toISOString();
    this.db
      .prepare(
        'INSERT INTO event_registrations (id, event_id, event_title, user_id, name, email, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
      )
      .run(id, params.eventId, params.eventTitle, params.userId ?? null, params.name.trim(), params.email.trim().toLowerCase(), now);
    return { id, createdAt: now };
  }

  public listEventRegistrations(userId?: string | null) {
    if (userId) {
      return this.db
        .prepare('SELECT id, event_id, event_title, name, email, created_at FROM event_registrations WHERE user_id = ? ORDER BY created_at DESC')
        .all(userId);
    }
    return this.db
      .prepare('SELECT id, event_id, event_title, name, email, created_at FROM event_registrations ORDER BY created_at DESC')
      .all();
  }
}
