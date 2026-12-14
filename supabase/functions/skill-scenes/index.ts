import { createClient } from 'npm:@supabase/supabase-js@2.110.8';
import { skillSceneHandler } from './handler.ts';

Deno.serve(skillSceneHandler(async token => {
  const client = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!, {
    global: { headers: { Authorization: 'Bearer ' + token } },
    auth: { persistSession: false, autoRefreshToken: false }
  });
  const { data, error } = await client.auth.getUser(token);
  if (error || !data.user) return null;
  const result = await client.from('user_profiles').select('role').eq('id', data.user.id).single();
  if (result.error) throw result.error;
  return result.data.role;
}));
