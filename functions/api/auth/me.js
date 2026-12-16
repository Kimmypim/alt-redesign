import { isAuthenticated, jsonResponse } from '../_auth.js';

export async function onRequestGet({ request, env }) {
  const authenticated = await isAuthenticated(request, env);
  return jsonResponse({ authenticated }, 200, { 'Cache-Control': 'no-store' });
}
