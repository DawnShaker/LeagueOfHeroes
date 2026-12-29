import { accountModePath, defaultAccountMode, isLocalAuthBypassEnabled, isTestAccountConfigured, localAccountPreviewProfile, normalizeAccountRole, testAccountSupabase } from '../../utils/testAccount';

export async function masterCatalogUser(deny: (message: string) => void): Promise<string | undefined> {
  if (isLocalAuthBypassEnabled) return localAccountPreviewProfile.id;
  if (!isTestAccountConfigured || !testAccountSupabase) {
    deny('Для мастерской нужен настроенный Supabase и вход через Discord.');
    return;
  }
  const { data, error } = await testAccountSupabase.auth.getSession();
  if (error) throw error;
  if (!data.session) {
    const next = location.pathname + location.search + location.hash;
    location.replace('/test/auth/?next=' + encodeURIComponent(next));
    return;
  }
  const user = data.session.user;
  const { data: profile, error: profileError } = await testAccountSupabase
    .from('user_profiles').select('role').eq('id', user.id).single();
  if (profileError || !profile) {
    deny('Не удалось проверить профиль мастера.');
    return;
  }
  const role = normalizeAccountRole(profile.role);
  if (role !== 'master' && role !== 'admin') {
    location.replace(accountModePath(defaultAccountMode(role)));
    return;
  }
  if (!(user.identities?.some(i => i.provider === 'discord') || user.app_metadata?.provider === 'discord' || user.app_metadata?.providers?.includes('discord'))) {
    deny('Для мастерской нужен вход через Discord.');
    return;
  }
  return user.id;
}
