import { z } from 'zod';
import { AuthRetryableFetchError, AuthSessionMissingError, FunctionsFetchError } from '@supabase/supabase-js';
import { beforeEach, expect, it, vi } from 'vitest';
import { invokeEdge } from './edge';
const { invoke, getSession } = vi.hoisted(() => ({ invoke: vi.fn(), getSession: vi.fn() }));
vi.mock('./supabase', () => ({ getSupabase: () => ({ auth: { getSession }, functions: { invoke } }) }));
const schema = z.object({ value: z.number() });
beforeEach(() => {
  invoke.mockReset();
  getSession.mockReset().mockResolvedValue({ data: { session: { access_token: 'test-token' } }, error: null });
});
it('rejects guests before making the Edge request', async () => {
  getSession.mockResolvedValue({ data: { session: null }, error: null });
  await expect(invokeEdge('example', {}, schema)).rejects.toMatchObject({ code: 'UNAUTHORIZED' });
  expect(invoke).not.toHaveBeenCalled();
});
it.each([
  [new AuthSessionMissingError(), 'UNAUTHORIZED'],
  [new AuthRetryableFetchError('Offline while refreshing', 0), 'NETWORK_ERROR'],
])('distinguishes a missing session from an unreachable Auth service', async (error, code) => {
  getSession.mockResolvedValue({ data: { session: null }, error });
  await expect(invokeEdge('example', {}, schema)).rejects.toMatchObject({ code });
  expect(invoke).not.toHaveBeenCalled();
});
it('treats an unstructured HTTP 401 response as a sign-in error', async () => {
  invoke.mockResolvedValue({ data: null, error: new Error('Unauthorized'), response: { status: 401 } });
  await expect(invokeEdge('example', {}, schema)).rejects.toMatchObject({ code: 'UNAUTHORIZED' });
});
it.each(['RATE_LIMITED', 'UPSTREAM_ERROR', 'FUTURE_ERROR'])('preserves structured Edge code %s for the UI', async (code) => {
  invoke.mockResolvedValue({ data: null, error: new Error(), response: { status: 502, json: async () => ({ error: { code, message: 'Server English text' } }) } });
  await expect(invokeEdge('example', {}, schema)).rejects.toMatchObject({ code });
});
it.each(['not-json', '{"error":{"message":"Missing code"}}'])('turns malformed Edge failures into a typed service fallback: %s', async (body) => {
  invoke.mockResolvedValue({ data: null, error: new Error(), response: new Response(body, { status: 502 }) });
  await expect(invokeEdge('example', {}, schema)).rejects.toMatchObject({ code: 'SERVICE_UNAVAILABLE' });
});
it('distinguishes transport failures from service responses', async () => {
  invoke.mockResolvedValue({ data: null, error: new FunctionsFetchError(new Error('Fetch failed')) });
  await expect(invokeEdge('example', {}, schema)).rejects.toMatchObject({ code: 'NETWORK_ERROR' });
});
it('rejects invalid successful payloads with a typed response error', async () => {
  invoke.mockResolvedValue({ data: { data: { value: 'wrong' } }, error: null });
  await expect(invokeEdge('example', {}, schema)).rejects.toMatchObject({ code: 'INVALID_RESPONSE' });
});
it('returns validated successful data', async () => {
  invoke.mockResolvedValue({ data: { data: { value: 7 } }, error: null });
  await expect(invokeEdge('example', {}, schema)).resolves.toEqual({ value: 7 });
  expect(invoke).toHaveBeenCalledWith('example', { body: {}, headers: { Authorization: 'Bearer test-token' } });
});
