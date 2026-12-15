import { app, HttpRequest, HttpResponseInit, InvocationContext } from '@azure/functions';
import { sql } from '../lib/db.js';

async function handler(_req: HttpRequest, _ctx: InvocationContext): Promise<HttpResponseInit> {
  try {
    await sql`SELECT 1`;
    return { status: 200, jsonBody: { ok: true } };
  } catch (err: any) {
    return { status: 503, jsonBody: { ok: false, error: String(err?.message ?? err) } };
  }
}

app.http('health', { methods: ['GET', 'HEAD'], authLevel: 'anonymous', route: 'health', handler });
