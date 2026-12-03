import { accountModePath, defaultAccountMode, isLocalAuthBypassEnabled, localAccountPreviewProfile, normalizeAccountRole, testAccountSupabase, type AccountRole } from '../utils/testAccount';
import { cabinetToolPath,type CabinetTool } from '../utils/cabinetNavigation';
import { isReferralId } from '../../supabase/functions/_shared/accountReferrals';
import { hasTeamWorkspaceAccess } from '../utils/teamWorkspace';

function setDocumentsMasterBack(back: HTMLAnchorElement) {
  back.href = accountModePath('master');
  back.textContent = 'В кабинет мастера';
}

export async function accountToolContext(tool: CabinetTool, requiredRole?: AccountRole) {
  const status = document.querySelector<HTMLElement>('#tool-auth-status')!;
  if (isLocalAuthBypassEnabled && tool === 'documents') {
    if (defaultAccountMode('admin') === 'master') setDocumentsMasterBack(document.querySelector<HTMLAnchorElement>('#tool-back')!);
    document.querySelector<HTMLElement>('#tool-profile')!.textContent = localAccountPreviewProfile.display_name;
    document.querySelector<HTMLElement>('#tool-content')!.hidden = false;
    status.hidden = true;
    return localAccountPreviewProfile;
  }
  if (isLocalAuthBypassEnabled) {
    const target=new URL(cabinetToolPath(tool,true,defaultAccountMode('admin')),location.origin);
    const character=new URLSearchParams(location.search).get('character');
    if(['development','reviews','lifecycle','dice','downtime','sheet','economy'].includes(tool)&&character&&/^[0-9a-f-]{36}$/i.test(character))target.searchParams.set('character',character);
    const review=new URLSearchParams(location.search).get('review');if(tool==='reviews'&&review&&/^[0-9a-f-]{36}$/i.test(review))target.searchParams.set('review',review);
    if(tool==='moderation'){const params=new URLSearchParams(location.search);for(const key of ['q','staff_q','page','staff_page']){const value=params.get(key);if(value)target.searchParams.set(key,value);}}
    if(tool==='support'){const params=new URLSearchParams(location.search);for(const key of ['bug','scope','status','q','page']){const value=params.get(key);if(value)target.searchParams.set(key,value);}}
    if(tool==='announcements'){const params=new URLSearchParams(location.search);for(const key of ['announcement','category','q','page']){const value=params.get(key);if(value)target.searchParams.set(key,value);}}
    if(tool==='notifications'){const params=new URLSearchParams(location.search);for(const key of ['unread','category']){const value=params.get(key);if(value)target.searchParams.set(key,value);}}
    if(['games','results','loot'].includes(tool)){const params=new URLSearchParams(location.search);for(const key of ['game','scope','q','report',...(tool==='games'?['page','stage','format']:[])]){const value=params.get(key);if(value)target.searchParams.set(key,value);}}
    if(tool==='loot-discussion'){const item=new URLSearchParams(location.search).get('item');if(item)target.searchParams.set('item',item);}
    if(tool==='profile'){
      const params=new URLSearchParams(location.search),user=params.get('user'),ref=params.get('ref');
      if(user)target.searchParams.set('user',user);
      if(isReferralId(ref))target.searchParams.set('ref',ref);
    }
    if(tool==='friends'){const scope=new URLSearchParams(location.search).get('scope');if(scope&&['friends','incoming','outgoing','blocked'].includes(scope))target.searchParams.set('scope',scope);}
    if(tool==='chat'){const params=new URLSearchParams(location.search);for(const key of ['game','channel','dialog','message']){const value=params.get(key);if(value!==null)target.searchParams.set(key,value);}}
    if(tool==='profile'&&['#profile-collection','#profile-activity','#profile-referrals','#profile-shop','#profile-polls'].includes(location.hash))target.hash=location.hash;
    if(tool==='guide'&&location.hash==='#account-rewards')target.hash=location.hash;
    if(tool==='rewards'&&location.hash==='#master-points')target.hash=location.hash;
    if(tool==='notifications'&&location.hash==='#game-notification-queue')target.hash=location.hash;
    if(tool==='moderation'&&location.hash==='#moderation-chats')target.hash=location.hash;
    if(tool==='games'&&/^#game-application-[0-9a-f-]{36}$/i.test(location.hash))target.hash=location.hash;
    location.replace(target.pathname+target.search+target.hash);
    return null;
  }
  try {
    if (!testAccountSupabase) throw new Error('Кабинет пока недоступен. Повторите вход позже.');
    const {data,error}=await testAccountSupabase.auth.getSession();
    if(error)throw error;
    if(!data.session){location.replace('/test/auth/?next='+encodeURIComponent(location.pathname+location.search+location.hash));return null;}
    const {data:profile,error:profileError}=await testAccountSupabase.from('user_profiles').select('id,display_name,role').eq('id',data.session.user.id).single();
    if(profileError||!profile)throw new Error('Не удалось загрузить профиль. Повторите вход.');
    const role=normalizeAccountRole(profile.role);
    if (tool === 'documents') {
      if (!await hasTeamWorkspaceAccess(testAccountSupabase, role)) {
        throw new Error('Документы доступны участникам рабочих пространств и администраторам.');
      }
    } else if (requiredRole && role !== requiredRole) {
      throw new Error('Этот раздел доступен администраторам сайта.');
    }
    const back = document.querySelector<HTMLAnchorElement>('#tool-back')!;
    if (tool === 'documents' && role === 'master') setDocumentsMasterBack(back);
    else if (tool === 'documents' && role !== 'admin') {
      back.href = accountModePath(role);
      back.textContent = 'В личный кабинет';
    } else if (!back.dataset.fixedBack) back.href=accountModePath(defaultAccountMode(role));
    document.querySelector<HTMLElement>('#tool-profile')!.textContent=profile.display_name||'Лига Героев';
    document.querySelector<HTMLElement>('#tool-content')!.hidden=false;status.hidden=true;
    return {id:profile.id as string,role};
  }catch(error){status.textContent=(error as Error).message;status.dataset.kind='error';return null;}
}
