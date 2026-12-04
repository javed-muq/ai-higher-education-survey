import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.set('trust proxy', 1);

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
const DATA_DIR = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'responses.json');
const AUTH_FILE = path.join(DATA_DIR, 'researcher-auth.json');

const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Ensure data folder exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

interface ClaimedAuthRecord {
  username: string;
  salt: string;
  passwordHash: string;
  claimedAt: string;
}

function isEnvAuthConfigured(): boolean {
  return Boolean(
    process.env.RESEARCHER_USERNAME &&
    process.env.RESEARCHER_USERNAME.trim().length > 0 &&
    process.env.RESEARCHER_PASSWORD &&
    process.env.RESEARCHER_PASSWORD.trim().length > 0
  );
}

function loadClaimedAuth(): ClaimedAuthRecord | null {
  try {
    if (fs.existsSync(AUTH_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(AUTH_FILE, 'utf-8'));
      if (parsed && typeof parsed.username === 'string' && typeof parsed.salt === 'string' && typeof parsed.passwordHash === 'string') {
        return parsed as ClaimedAuthRecord;
      }
    }
  } catch (err) {
    console.error('Error reading researcher auth file:', err);
  }
  return null;
}

function timingSafeEqualStrings(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a, 'utf8').digest();
  const hashB = crypto.createHash('sha256').update(b, 'utf8').digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function verifyScryptPassword(password: string, salt: string, expectedHashHex: string): boolean {
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHashHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function createSessionToken(username: string): string {
  const payload = Buffer.from(
    JSON.stringify({
      sub: username,
      role: 'researcher',
      exp: Date.now() + TOKEN_TTL_MS
    }),
    'utf8'
  ).toString('base64url');

  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');

  return `${payload}.${signature}`;
}

function verifySessionToken(token: string): { username: string } | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, signatureB64] = parts;
  if (!payloadB64 || !signatureB64) return null;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payloadB64)
    .digest('base64url');

  if (!timingSafeEqualStrings(signatureB64, expectedSig)) {
    return null;
  }

  try {
    const decoded = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    if (
      decoded &&
      decoded.role === 'researcher' &&
      typeof decoded.sub === 'string' &&
      typeof decoded.exp === 'number' &&
      decoded.exp > Date.now()
    ) {
      return { username: decoded.sub };
    }
  } catch {
    return null;
  }
  return null;
}

function extractBearerToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  return authHeader.slice(7).trim() || null;
}

function requireResearcherAuth(req: Request, res: Response, next: NextFunction) {
  const token = extractBearerToken(req);
  const session = token ? verifySessionToken(token) : null;
  if (!session) {
    return res.status(401).json({ success: false, error: 'Researcher authentication required' });
  }
  (req as any).researcher = session;
  return next();
}

// Simple in-memory rate limiting for login attempts
const loginAttempts = new Map<string, { count: number; resetAt: number }>();
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const MAX_LOGIN_ATTEMPTS = 15;

function checkLoginRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || entry.resetAt <= now) {
    loginAttempts.set(ip, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX_LOGIN_ATTEMPTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

function loadResponses(): any[] {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Error reading responses file:', err);
  }
  return [];
}

function saveResponses(responses: any[]) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(responses, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving responses file:', err);
  }
}

function computeMetrics(p: any = {}, c: any = {}, t: any = {}, bi: any = {}, tr: any = {}) {
  const tip1 = Number(p.tipi1) || 4;
  const tip2 = Number(p.tipi2) || 4;
  const tip3 = Number(p.tipi3) || 4;
  const tip4 = Number(p.tipi4) || 4;
  const tip5 = Number(p.tipi5) || 4;
  const tip6 = Number(p.tipi6) || 4;
  const tip7 = Number(p.tipi7) || 4;
  const tip8 = Number(p.tipi8) || 4;
  const tip9 = Number(p.tipi9) || 4;
  const tip10 = Number(p.tipi10) || 4;

  const extraversion = Number(((tip1 + (8 - tip6)) / 2).toFixed(2));
  const agreeableness = Number((((8 - tip2) + tip7) / 2).toFixed(2));
  const conscientiousness = Number(((tip3 + (8 - tip8)) / 2).toFixed(2));
  const emotionalStability = Number((((8 - tip4) + tip9) / 2).toFixed(2));
  const openness = Number(((tip5 + (8 - tip10)) / 2).toFixed(2));

  const parts = [c.part1, c.part2, c.part3, c.part4, c.part5, c.part6];
  const clan = Number((parts.reduce((acc, part) => acc + (Number(part?.A) || 0), 0) / 6).toFixed(2));
  const adhocracy = Number((parts.reduce((acc, part) => acc + (Number(part?.B) || 0), 0) / 6).toFixed(2));
  const market = Number((parts.reduce((acc, part) => acc + (Number(part?.C) || 0), 0) / 6).toFixed(2));
  const hierarchy = Number((parts.reduce((acc, part) => acc + (Number(part?.D) || 0), 0) / 6).toFixed(2));

  const pe = Number(((Number(t.pe1 || 0) + Number(t.pe2 || 0) + Number(t.pe3 || 0) + Number(t.pe4 || 0)) / 4).toFixed(2));
  const ee = Number(((Number(t.ee1 || 0) + Number(t.ee2 || 0) + Number(t.ee3 || 0) + Number(t.ee4 || 0)) / 4).toFixed(2));
  const si = Number(((Number(t.si1 || 0) + Number(t.si2 || 0)) / 2).toFixed(2));
  const fc = Number(((Number(t.fc1 || 0) + Number(t.fc2 || 0) + Number(t.fc3 || 0)) / 3).toFixed(2));

  const biScore = Number(((Number(bi.bi1 || 0) + Number(bi.bi2 || 0)) / 2).toFixed(2));

  const comp = Number(((Number(tr.cmptn1 || 0) + Number(tr.cmptn2 || 0) + Number(tr.cmptn3 || 0) + Number(tr.cmptn4 || 0)) / 4).toFixed(2));
  const benev = Number(((Number(tr.bnvln1 || 0) + Number(tr.bnvln2 || 0) + Number(tr.bnvln3 || 0)) / 3).toFixed(2));
  const integ = Number(((Number(tr.intgrt1 || 0) + Number(tr.intgrt2 || 0) + Number(tr.intgrt3 || 0)) / 3).toFixed(2));
  const intent = Number(((Number(tr.intent1 || 0) + Number(tr.intent2 || 0) + Number(tr.intent3 || 0)) / 3).toFixed(2));
  const overallTrust = Number(((comp + benev + integ) / 3).toFixed(2));

  return {
    tipiScores: { extraversion, agreeableness, conscientiousness, emotionalStability, openness },
    cultureScores: { clan, adhocracy, market, hierarchy },
    techScores: { performanceExpectancy: pe, effortExpectancy: ee, socialInfluence: si, facilitatingConditions: fc },
    behavioralIntentionScore: biScore,
    trustScores: { competence: comp, benevolence: benev, integrity: integ, intent, overallTrust }
  };
}

// REST API Endpoints
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Researcher Auth Status
app.get('/api/auth/status', (req: Request, res: Response) => {
  const envConfigured = isEnvAuthConfigured();
  const claimed = loadClaimedAuth();
  const needsSetup = !envConfigured && !claimed;

  const token = extractBearerToken(req);
  const session = token ? verifySessionToken(token) : null;

  res.json({
    needsSetup,
    authenticated: Boolean(session),
    username: session?.username || null
  });
});

// One-time first-run Researcher Account Setup (locks once claimed or when env credentials exist)
app.post('/api/auth/setup', (req: Request, res: Response) => {
  if (isEnvAuthConfigured() || loadClaimedAuth()) {
    return res.status(403).json({
      success: false,
      error: 'Researcher credentials are already configured.'
    });
  }

  const rawUsername = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
  const rawPassword = typeof req.body?.password === 'string' ? req.body.password : '';

  if (rawUsername.length < 3 || rawUsername.length > 64) {
    return res.status(400).json({
      success: false,
      error: 'Username must be between 3 and 64 characters.'
    });
  }

  if (rawPassword.length < 6 || rawPassword.length > 128) {
    return res.status(400).json({
      success: false,
      error: 'Password must be between 6 and 128 characters.'
    });
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const passwordHash = hashPassword(rawPassword, salt);
  const record: ClaimedAuthRecord = {
    username: rawUsername,
    salt,
    passwordHash,
    claimedAt: new Date().toISOString()
  };

  try {
    // Exclusive file creation guarantees only one concurrent setup succeeds
    fs.writeFileSync(AUTH_FILE, JSON.stringify(record, null, 2), { encoding: 'utf-8', flag: 'wx' });
  } catch (err: any) {
    if (err?.code === 'EEXIST') {
      return res.status(403).json({
        success: false,
        error: 'Researcher credentials have already been claimed.'
      });
    }
    console.error('Error saving researcher credentials:', err);
    return res.status(500).json({ success: false, error: 'Failed to save researcher account.' });
  }

  const token = createSessionToken(rawUsername);
  return res.status(201).json({
    success: true,
    token,
    username: rawUsername
  });
});

// Researcher Login
app.post('/api/auth/login', (req: Request, res: Response) => {
  const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
  if (!checkLoginRateLimit(clientIp)) {
    return res.status(429).json({
      success: false,
      error: 'Too many sign-in attempts. Please wait 15 minutes and try again.'
    });
  }

  const envConfigured = isEnvAuthConfigured();
  const claimed = loadClaimedAuth();

  if (!envConfigured && !claimed) {
    return res.status(400).json({
      success: false,
      error: 'Researcher account has not been initialized yet.'
    });
  }

  const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!username || !password) {
    return res.status(400).json({
      success: false,
      error: 'Username and password are required.'
    });
  }

  let valid = false;
  if (envConfigured) {
    const envUser = process.env.RESEARCHER_USERNAME!.trim();
    const envPass = process.env.RESEARCHER_PASSWORD!;
    valid = timingSafeEqualStrings(username, envUser) && timingSafeEqualStrings(password, envPass);
  } else if (claimed) {
    valid =
      timingSafeEqualStrings(username, claimed.username) &&
      verifyScryptPassword(password, claimed.salt, claimed.passwordHash);
  }

  if (!valid) {
    return res.status(401).json({
      success: false,
      error: 'Invalid username or password.'
    });
  }

  loginAttempts.delete(clientIp);
  const token = createSessionToken(username);
  return res.json({
    success: true,
    token,
    username
  });
});

// Get all responses (Protected: Researcher only)
app.get('/api/survey/responses', requireResearcherAuth, (_req: Request, res: Response) => {
  const responses = loadResponses();
  res.json({ success: true, count: responses.length, responses });
});

// Submit a survey response (Public: Survey participants)
app.post('/api/survey/submit', (req: Request, res: Response) => {
  try {
    const surveyData = req.body;
    if (!surveyData || typeof surveyData !== 'object' || surveyData.consentGiven !== true || !surveyData.demographics) {
      return res.status(400).json({ success: false, error: 'Invalid or incomplete survey payload' });
    }

    const calculatedMetrics = computeMetrics(
      surveyData.personality,
      surveyData.culture,
      surveyData.technology,
      surveyData.behavioralIntention,
      surveyData.trustInAi
    );

    const responses = loadResponses();
    const newRecord = {
      ...surveyData,
      id: surveyData.id || `UOG-AI-${Date.now()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
      submittedAt: surveyData.submittedAt || new Date().toISOString(),
      calculatedMetrics
    };

    responses.unshift(newRecord);
    saveResponses(responses);

    return res.status(201).json({
      success: true,
      message: 'Survey submitted successfully',
      id: newRecord.id,
      timestamp: newRecord.submittedAt
    });
  } catch (err: any) {
    console.error('Error in /api/survey/submit:', err);
    return res.status(500).json({ success: false, error: 'Server error while saving submission' });
  }
});

// Delete a single response (Protected: Researcher only)
app.delete('/api/survey/responses/:id', requireResearcherAuth, (req: Request, res: Response) => {
  const id = req.params.id;
  let responses = loadResponses();
  const initialLength = responses.length;
  responses = responses.filter((r: any) => r.id !== id);
  if (responses.length !== initialLength) {
    saveResponses(responses);
    return res.json({ success: true, message: 'Response removed' });
  }
  return res.status(404).json({ success: false, error: 'Response not found' });
});

// Clear all responses (Protected: Researcher only)
app.post('/api/survey/reset', requireResearcherAuth, (_req: Request, res: Response) => {
  saveResponses([]);
  res.json({ success: true, message: 'All responses cleared' });
});

// Export CSV endpoint (Protected: Researcher only)
app.get('/api/survey/export/csv', requireResearcherAuth, (_req: Request, res: Response) => {
  const responses = loadResponses();
  if (responses.length === 0) {
    return res.status(200).send('No data available to export');
  }

  const escapeCsv = (val: any) => {
    const str = String(val ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const headers = [
    'Response_ID', 'Submitted_At', 'University', 'Gender', 'Age_Group', 'Respondent_Group',
    'Institution_Type', 'Qualification', 'Qualification_Other', 'Years_Experience', 'AI_Experience', 'AI_Frequency',
    'TIPI1', 'TIPI2', 'TIPI3', 'TIPI4', 'TIPI5', 'TIPI6', 'TIPI7', 'TIPI8', 'TIPI9', 'TIPI10',
    'Extraversion', 'Agreeableness', 'Conscientiousness', 'EmotionalStability', 'Openness',
    'OCAI_P1_A', 'OCAI_P1_B', 'OCAI_P1_C', 'OCAI_P1_D',
    'OCAI_P2_A', 'OCAI_P2_B', 'OCAI_P2_C', 'OCAI_P2_D',
    'OCAI_P3_A', 'OCAI_P3_B', 'OCAI_P3_C', 'OCAI_P3_D',
    'OCAI_P4_A', 'OCAI_P4_B', 'OCAI_P4_C', 'OCAI_P4_D',
    'OCAI_P5_A', 'OCAI_P5_B', 'OCAI_P5_C', 'OCAI_P5_D',
    'OCAI_P6_A', 'OCAI_P6_B', 'OCAI_P6_C', 'OCAI_P6_D',
    'OCAI_Clan_Avg', 'OCAI_Adhocracy_Avg', 'OCAI_Market_Avg', 'OCAI_Hierarchy_Avg',
    'PE1', 'PE2', 'PE3', 'PE4', 'PE_Mean',
    'EE1', 'EE2', 'EE3', 'EE4', 'EE_Mean',
    'SI1', 'SI2', 'SI_Mean',
    'FC1', 'FC2', 'FC3', 'FC_Mean',
    'BI1', 'BI2', 'BI_Mean',
    'CMPTN1', 'CMPTN2', 'CMPTN3', 'CMPTN4', 'CMPTN_Mean',
    'BNVLN1', 'BNVLN2', 'BNVLN3', 'BNVLN_Mean',
    'INTGRT1', 'INTGRT2', 'INTGRT3', 'INTGRT_Mean',
    'TRUST_Overall',
    'INTENT1', 'INTENT2', 'INTENT3', 'INTENT_Mean'
  ];

  const rows = responses.map((r: any) => {
    const d = r.demographics || {};
    const p = r.personality || {};
    const c = r.culture || { part1: {}, part2: {}, part3: {}, part4: {}, part5: {}, part6: {} };
    const t = r.technology || {};
    const bi = r.behavioralIntention || {};
    const tr = r.trustInAi || {};
    const m = r.calculatedMetrics || {
      tipiScores: {},
      cultureScores: {},
      techScores: {},
      trustScores: {}
    };

    return [
      r.id,
      r.submittedAt,
      escapeCsv(d.universityName),
      escapeCsv(d.gender),
      escapeCsv(d.ageGroup),
      escapeCsv(d.respondentGroup),
      escapeCsv(d.institutionType),
      escapeCsv(d.qualification),
      escapeCsv(d.qualificationOther || ''),
      escapeCsv(d.yearsExperience),
      escapeCsv(d.aiExperience),
      escapeCsv(d.aiFrequency),
      p.tipi1, p.tipi2, p.tipi3, p.tipi4, p.tipi5, p.tipi6, p.tipi7, p.tipi8, p.tipi9, p.tipi10,
      m.tipiScores?.extraversion ?? '', m.tipiScores?.agreeableness ?? '', m.tipiScores?.conscientiousness ?? '', m.tipiScores?.emotionalStability ?? '', m.tipiScores?.openness ?? '',
      c.part1?.A ?? '', c.part1?.B ?? '', c.part1?.C ?? '', c.part1?.D ?? '',
      c.part2?.A ?? '', c.part2?.B ?? '', c.part2?.C ?? '', c.part2?.D ?? '',
      c.part3?.A ?? '', c.part3?.B ?? '', c.part3?.C ?? '', c.part3?.D ?? '',
      c.part4?.A ?? '', c.part4?.B ?? '', c.part4?.C ?? '', c.part4?.D ?? '',
      c.part5?.A ?? '', c.part5?.B ?? '', c.part5?.C ?? '', c.part5?.D ?? '',
      c.part6?.A ?? '', c.part6?.B ?? '', c.part6?.C ?? '', c.part6?.D ?? '',
      m.cultureScores?.clan ?? '', m.cultureScores?.adhocracy ?? '', m.cultureScores?.market ?? '', m.cultureScores?.hierarchy ?? '',
      t.pe1, t.pe2, t.pe3, t.pe4, m.techScores?.performanceExpectancy ?? '',
      t.ee1, t.ee2, t.ee3, t.ee4, m.techScores?.effortExpectancy ?? '',
      t.si1, t.si2, m.techScores?.socialInfluence ?? '',
      t.fc1, t.fc2, t.fc3, m.techScores?.facilitatingConditions ?? '',
      bi.bi1, bi.bi2, m.behavioralIntentionScore ?? '',
      tr.cmptn1, tr.cmptn2, tr.cmptn3, tr.cmptn4, m.trustScores?.competence ?? '',
      tr.bnvln1, tr.bnvln2, tr.bnvln3, m.trustScores?.benevolence ?? '',
      tr.intgrt1, tr.intgrt2, tr.intgrt3, m.trustScores?.integrity ?? '',
      m.trustScores?.overallTrust ?? '',
      tr.intent1, tr.intent2, tr.intent3, m.trustScores?.intent ?? ''
    ].join(',');
  });

  const csvContent = [headers.join(','), ...rows].join('\n');
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', `attachment; filename="UOG_AI_Survey_Data_${new Date().toISOString().split('T')[0]}.csv"`);
  return res.send(csvContent);
});

async function startServer() {
  const isDev = process.env.NODE_ENV !== 'production';

  if (isDev) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, host: '0.0.0.0', port: PORT },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
