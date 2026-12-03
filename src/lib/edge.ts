import { z } from 'zod';
import { FunctionsFetchError, isAuthRetryableFetchError, isAuthSessionMissingError } from '@supabase/supabase-js';
import { errorSchema } from '../../supabase/functions/_shared/contracts';
import { getSupabase } from './supabase';
import { EdgeRequestError } from './edge-error';
export async function invokeEdge<T>(name: string, body: unknown, schema: z.ZodType<T>): Promise<T> {
  const client = getSupabase();
  const { data: auth, error: authError } = await client.auth.getSession();
  if (authError) {
    if (isAuthSessionMissingError(authError) || authError.status === 401) throw new EdgeRequestError('UNAUTHORIZED');
    throw new EdgeRequestError(isAuthRetryableFetchError(authError) && authError.status === 0 ? 'NETWORK_ERROR' : 'SERVICE_UNAVAILABLE');
  }
  if (!auth.session?.access_token) throw new EdgeRequestError('UNAUTHORIZED');
  const { data, error, response } = await client.functions.invoke(name, {
    body: body as Record<string, unknown>,
    headers: { Authorization: `Bearer ${auth.session.access_token}` },
  });
  if (error) {
    if (response?.status === 401) throw new EdgeRequestError('UNAUTHORIZED');
    if (response) {
      const parsed = errorSchema.safeParse(await response.json().catch(() => null));
      if (parsed.success) throw new EdgeRequestError(parsed.data.error.code);
    }
    throw new EdgeRequestError(error instanceof FunctionsFetchError ? 'NETWORK_ERROR' : 'SERVICE_UNAVAILABLE');
  }
  const parsed = z.object({ data: schema }).safeParse(data);
  if (!parsed.success) throw new EdgeRequestError('INVALID_RESPONSE');
  return parsed.data.data;
}
