import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const rawUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() ?? '';
const rawPublishableKey =
  (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined)?.trim() ?? '';

export const SUPABASE_URL = rawUrl;
export const isSupabaseConfigured = Boolean(
  rawUrl &&
    rawPublishableKey &&
    rawUrl.startsWith('https://') &&
    !rawUrl.includes('MY_SUPABASE')
);

let clientInstance: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  if (clientInstance) return clientInstance;

  clientInstance = createClient(rawUrl, rawPublishableKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      storageKey: 'oyl-supabase-auth',
    },
    global: {
      headers: {
        'x-application-name': 'oyl-own-your-life',
      },
    },
  });

  return clientInstance;
}

export interface ConnectionCheckResult {
  configured: boolean;
  reachable: boolean;
  schemaReady: boolean;
  sampleTable?: string;
  sampleCount?: number;
  message: string;
}

/**
 * Non-destructive connection probe: checks whether Supabase is reachable and whether
 * OYL tables have been pushed to the hosted database yet.
 */
export async function checkSupabaseConnection(): Promise<ConnectionCheckResult> {
  const client = getSupabaseClient();
  if (!client) {
    return {
      configured: false,
      reachable: false,
      schemaReady: false,
      message: 'Supabase URL or publishable key is not configured. Running in local-only mode.',
    };
  }

  try {
    const { data, error } = await client
      .from('feature_flags')
      .select('key, enabled')
      .limit(5);

    if (error) {
      const missingTable =
        error.code === 'PGRST205' ||
        error.code === '42P01' ||
        /relation .* does not exist|could not find the table/i.test(error.message);

      if (missingTable) {
        return {
          configured: true,
          reachable: true,
          schemaReady: false,
          message:
            'Connected to Supabase project, but OYL database migration has not been pushed yet.',
        };
      }

      return {
        configured: true,
        reachable: false,
        schemaReady: false,
        message: error.message || 'Unable to query Supabase right now.',
      };
    }

    return {
      configured: true,
      reachable: true,
      schemaReady: true,
      sampleTable: 'feature_flags',
      sampleCount: Array.isArray(data) ? data.length : 0,
      message: `Connected to Supabase (${Array.isArray(data) ? data.length : 0} feature flags loaded).`,
    };
  } catch (err) {
    return {
      configured: true,
      reachable: false,
      schemaReady: false,
      message: err instanceof Error ? err.message : 'Network error reaching Supabase.',
    };
  }
}

export function getOrCreateDeviceId(): string {
  const KEY = 'oyl_device_id_v1';
  try {
    const existing = localStorage.getItem(KEY);
    if (existing && /^[a-zA-Z0-9_-]{8,64}$/.test(existing)) return existing;
    const bytes = new Uint8Array(12);
    crypto.getRandomValues(bytes);
    const id =
      'dev_' +
      Array.from(bytes, (b) => b.toString(16).padStart(2, '0'))
        .join('');
    localStorage.setItem(KEY, id);
    return id;
  } catch {
    return 'dev_ephemeral';
  }
}
