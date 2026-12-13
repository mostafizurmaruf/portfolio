#!/usr/bin/env node
/**
 * MCP server (stdio) for managing portfolio projects from Claude Code.
 *
 * It talks to the site's own REST API (README → REST API), logging in with the
 * admin account, so it works against local dev or the live site alike.
 * No dependencies: plain Node 20+.
 *
 * Config — env vars, or a gitignored `.env.mcp` file in the repo root:
 *   PORTFOLIO_URL       e.g. https://example.com (default http://localhost:3000)
 *   PORTFOLIO_EMAIL     admin email
 *   PORTFOLIO_PASSWORD  admin password
 */
import { readFileSync, openAsBlob, statSync } from 'node:fs';
import { basename, dirname, isAbsolute, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline';
import { generateCover } from './cover.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// ─── Config ──────────────────────────────────────────────────────────────────
function loadEnvFile(file) {
  let text;
  try {
    text = readFileSync(file, 'utf8');
  } catch {
    return;
  }
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (!m || process.env[m[1]] !== undefined) continue;
    process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  }
}
loadEnvFile(resolve(ROOT, '.env.mcp'));

const BASE = (process.env.PORTFOLIO_URL || 'http://localhost:3000').replace(/\/+$/, '');
const EMAIL = process.env.PORTFOLIO_EMAIL;
const PASSWORD = process.env.PORTFOLIO_PASSWORD;

// ─── API client ──────────────────────────────────────────────────────────────
let cookie = null;
let loggingIn = null;

/** One login at a time; concurrent calls share it. */
function login() {
  loggingIn ??= doLogin().finally(() => (loggingIn = null));
  return loggingIn;
}

async function doLogin() {
  if (!EMAIL || !PASSWORD) {
    throw new Error('PORTFOLIO_EMAIL and PORTFOLIO_PASSWORD are not set (put them in .env.mcp in the repo root).');
  }
  const res = await fetch(`${BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email: EMAIL, password: PASSWORD }),
  });
  if (!res.ok) throw new Error(`Login failed (${res.status}): ${await res.text()}`);
  const set = res.headers.getSetCookie().find((c) => c.startsWith('admin_session='));
  if (!set) throw new Error('Login succeeded but no admin_session cookie came back.');
  cookie = set.split(';')[0];
}

/** Calls the API; logs in on demand and once more if the session expired. */
async function api(method, path, body, { auth = true, retried = false } = {}) {
  if (auth && !cookie) await login();
  const headers = {};
  if (auth) headers.cookie = cookie;
  let payload;
  if (body instanceof FormData) payload = body;
  else if (body !== undefined) {
    headers['content-type'] = 'application/json';
    payload = JSON.stringify(body);
  }
  const res = await fetch(`${BASE}${path}`, { method, headers, body: payload });
  if (res.status === 401 && auth && !retried) {
    cookie = null;
    return api(method, path, body, { auth, retried: true });
  }
  if (res.status === 204) return null;
  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    data = text;
  }
  if (!res.ok) {
    const msg = typeof data === 'object' && data ? `${data.error}${data.details ? ` ${JSON.stringify(data.details)}` : ''}` : text;
    throw new Error(`${method} ${path} → ${res.status}: ${msg}`);
  }
  return data;
}

/**
 * Turns a local path or remote URL into an uploaded image URL (/uploads/…).
 * Values already pointing at the site (/uploads/…, or a site URL) are kept.
 */
async function ensureUploaded(src, kind = 'image') {
  if (!src) return src;
  if (src.startsWith('/uploads/') || src.startsWith(`${BASE}/`)) return src;

  let blob;
  let name;
  if (/^https?:\/\//i.test(src)) {
    const res = await fetch(src);
    if (!res.ok) throw new Error(`Could not download ${src} (${res.status})`);
    blob = await res.blob();
    name = basename(new URL(src).pathname) || 'image';
  } else {
    const path = isAbsolute(src) ? src : resolve(process.cwd(), src);
    statSync(path); // throws a clear ENOENT if missing
    blob = await openAsBlob(path);
    name = basename(path);
  }
  const form = new FormData();
  form.append('file', blob, name);
  form.append('kind', kind);
  const { url } = await api('POST', '/api/uploads', form);
  return url;
}

async function findProject({ id, slug }) {
  if (id) return api('GET', `/api/projects/${id}`, undefined, { auth: false });
  if (!slug) throw new Error('Give either id or slug.');
  const all = await api('GET', '/api/projects', undefined, { auth: false });
  const p = all.find((x) => x.slug === slug);
  if (!p) throw new Error(`No project with slug "${slug}".`);
  return p;
}

const slugify = (s) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const strip = ({ id, ...rest }) => rest;

/** Screenshot when there is a url (falls back to designed if it fails), else designed. */
async function coverFor({ style, url, ...rest }) {
  const want = style ?? (url ? 'screenshot' : 'designed');
  if (want === 'designed') return generateCover({ ...rest, style: 'designed' });
  try {
    return await generateCover({ ...rest, url, style: 'screenshot' });
  } catch (err) {
    if (style === 'screenshot') throw err;
    return generateCover({ ...rest, style: 'designed' });
  }
}

// ─── Tools ───────────────────────────────────────────────────────────────────
const projectFields = {
  title: { type: 'string', description: 'Project name' },
  slug: { type: 'string', description: 'URL slug (lowercase-dashes). Defaults to the slugified title.' },
  category: { type: 'string', description: 'Platform, e.g. "Mobile App", "Web App", "SaaS"' },
  tagline: { type: 'string', description: 'One-line pitch' },
  year: { type: 'string', description: 'e.g. "2026"' },
  cover: {
    type: 'string',
    description:
      'Cover image: a local file path or an https URL (uploaded automatically), or an existing /uploads/… URL. Leave out to generate one (screenshot of liveUrl, else a designed cover).',
  },
  device: { type: 'string', enum: ['desktop', 'mobile'], description: 'How the cover is framed. Default desktop.' },
  tech: { type: 'array', items: { type: 'string' }, description: 'Tech stack' },
  liveUrl: { type: 'string', description: 'Live site / store link' },
  description: { type: 'string', description: 'Overview paragraph' },
  challenge: {
    type: 'string',
    description: 'Required. The problem the project solved / main challenge. Write it from what the user said; if that is not enough, ask the user.',
  },
  outcome: { type: 'string', description: 'Result / impact' },
  features: { type: 'array', items: { type: 'string' }, description: 'Key features' },
  role: { type: 'string', description: 'Your role' },
  duration: { type: 'string', description: 'e.g. "3 months". Default "1 month" on create.' },
  sortOrder: { type: 'integer', description: 'Lower shows first. Default 0.' },
};

const REQUIRED_ON_CREATE = ['title', 'category', 'role', 'outcome', 'challenge'];

const tools = [
  {
    name: 'list_projects',
    description: 'List all portfolio projects (id, slug, title, category, year, sortOrder).',
    inputSchema: { type: 'object', properties: {} },
    run: async () => {
      const all = await api('GET', '/api/projects', undefined, { auth: false });
      return all.map(({ id, slug, title, category, year, sortOrder }) => ({ id, slug, title, category, year, sortOrder }));
    },
  },
  {
    name: 'get_project',
    description: 'Get every field of one project, by id or slug.',
    inputSchema: {
      type: 'object',
      properties: { id: { type: 'integer' }, slug: { type: 'string' } },
    },
    run: findProject,
  },
  {
    name: 'create_project',
    description:
      'Add a new project to the portfolio. title, category (the platform, e.g. "Mobile App"), role, outcome and challenge are required. ' +
      'If the user has not given role or outcome, ask them instead of inventing one. ' +
      'Write challenge (the problem the project solved) from what the user said; if what they said is not enough to write it, ask them for it instead of inventing one. ' +
      'Write the rest from what the user said.',
    inputSchema: { type: 'object', properties: projectFields, required: REQUIRED_ON_CREATE },
    run: async (args) => {
      const missing = REQUIRED_ON_CREATE.filter((k) => !String(args[k] ?? '').trim());
      if (missing.length) throw new Error(`Missing required field(s): ${missing.join(', ')}. Ask the user for them.`);
      const body = { device: 'desktop', duration: '1 month', ...args, slug: args.slug || slugify(args.title) };
      body.cover = await ensureUploaded(body.cover || (await coverFor({ ...body, url: body.liveUrl })));
      return api('POST', '/api/projects', body);
    },
  },
  {
    name: 'generate_cover',
    description:
      'Generate a cover image with headless Chrome and return its local file (view it before using it) and, unless upload is false, its /uploads/… URL. ' +
      'style "screenshot" captures url; "designed" renders a branded cover from title/category/tagline/tech.',
    inputSchema: {
      type: 'object',
      properties: {
        style: { type: 'string', enum: ['screenshot', 'designed'], description: 'Default: screenshot if url is given, else designed' },
        url: { type: 'string', description: 'Site to screenshot' },
        title: { type: 'string' },
        category: { type: 'string' },
        tagline: { type: 'string' },
        tech: { type: 'array', items: { type: 'string' } },
        device: { type: 'string', enum: ['desktop', 'mobile'], description: 'desktop 1600×1000, mobile 430×932' },
        hue: { type: 'integer', description: 'Accent hue 0–360 for designed covers (default: picked from the title)' },
        upload: { type: 'boolean', description: 'Upload to the site (default true)' },
      },
    },
    run: async ({ upload = true, ...opts }) => {
      const file = await coverFor(opts);
      return { file, url: upload ? await ensureUploaded(file) : undefined };
    },
  },
  {
    name: 'update_project',
    description: 'Change some fields of an existing project (find it by id or slug). Fields left out keep their value.',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'integer', description: 'Project id to update' },
        match_slug: { type: 'string', description: 'Or: current slug of the project to update' },
        regenerate_cover: {
          type: 'string',
          enum: ['screenshot', 'designed'],
          description: 'Replace the cover with a newly generated one from the (updated) project fields',
        },
        ...projectFields,
      },
    },
    run: async ({ id, match_slug, regenerate_cover, ...changes }) => {
      const current = await findProject({ id, slug: match_slug });
      const next = { ...strip(current), ...changes };
      if ('challenge' in changes && !String(changes.challenge ?? '').trim())
        throw new Error('challenge cannot be empty. Ask the user for it.');
      if (regenerate_cover) next.cover = await coverFor({ ...next, url: next.liveUrl, style: regenerate_cover });
      if (next.cover !== current.cover) next.cover = await ensureUploaded(next.cover);
      return api('PUT', `/api/projects/${current.id}`, next);
    },
  },
  {
    name: 'delete_project',
    description: 'Delete a project permanently (by id or slug). Confirm with the user first.',
    inputSchema: {
      type: 'object',
      properties: { id: { type: 'integer' }, slug: { type: 'string' } },
    },
    run: async (args) => {
      const p = await findProject(args);
      await api('DELETE', `/api/projects/${p.id}`);
      return { deleted: { id: p.id, slug: p.slug, title: p.title } };
    },
  },
  {
    name: 'upload_image',
    description: 'Upload an image (local path or https URL) and get its /uploads/… URL.',
    inputSchema: {
      type: 'object',
      properties: { source: { type: 'string', description: 'Local file path or https URL' } },
      required: ['source'],
    },
    run: async ({ source }) => ({ url: await ensureUploaded(source) }),
  },
];

// ─── MCP stdio transport (newline-delimited JSON-RPC 2.0) ────────────────────
const send = (msg) => process.stdout.write(`${JSON.stringify({ jsonrpc: '2.0', ...msg })}\n`);

async function onMessage(msg) {
  const { id, method, params } = msg;
  if (id === undefined) return; // notification
  try {
    switch (method) {
      case 'initialize':
        return send({
          id,
          result: {
            protocolVersion: params?.protocolVersion ?? '2025-06-18',
            capabilities: { tools: {} },
            serverInfo: { name: 'portfolio', version: '1.0.0' },
            instructions: `Manages projects on the portfolio at ${BASE}. Upload covers by passing a local path or URL as "cover".`,
          },
        });
      case 'ping':
        return send({ id, result: {} });
      case 'tools/list':
        return send({ id, result: { tools: tools.map(({ run, ...t }) => t) } });
      case 'tools/call': {
        const tool = tools.find((t) => t.name === params?.name);
        if (!tool) return send({ id, error: { code: -32602, message: `Unknown tool ${params?.name}` } });
        try {
          const out = await tool.run(params.arguments ?? {});
          return send({ id, result: { content: [{ type: 'text', text: JSON.stringify(out, null, 2) }] } });
        } catch (err) {
          return send({ id, result: { content: [{ type: 'text', text: String(err?.message ?? err) }], isError: true } });
        }
      }
      default:
        return send({ id, error: { code: -32601, message: `Method not found: ${method}` } });
    }
  } catch (err) {
    send({ id, error: { code: -32603, message: String(err?.message ?? err) } });
  }
}

createInterface({ input: process.stdin }).on('line', (line) => {
  if (!line.trim()) return;
  let msg;
  try {
    msg = JSON.parse(line);
  } catch {
    return send({ id: null, error: { code: -32700, message: 'Parse error' } });
  }
  onMessage(msg);
});
