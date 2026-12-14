import { scenesFor } from './scenes.ts';

const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Cache-Control': 'private, no-store',
  'Content-Type': 'application/json; charset=utf-8'
};

export function skillSceneHandler(resolveRole: (jwt: string) => Promise<string | null>) {
  return async (request: Request) => {
    const respond = (status: number, body: unknown = {}) =>
      new Response(JSON.stringify(body), { status, headers });
    if (request.method === 'OPTIONS') return respond(200);
    if (request.method !== 'POST') return respond(405);
    const token = request.headers.get('Authorization')?.match(/^Bearer (\S+)$/i)?.[1];
    if (!token) return respond(401);
    try {
      const role = await resolveRole(token);
      if (!role) return respond(401);
      const params = await request.json().catch(() => null);
      const scenes = scenesFor(role, params?.training === true);
      if (!scenes.length) return respond(403);
      return respond(200, { scenes, training: role === 'test_master' || params?.training === true });
    } catch {
      return respond(503);
    }
  };
}
