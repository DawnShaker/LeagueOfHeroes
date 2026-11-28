export type CabinetTool = 'reviews' | 'games' | 'rewards' | 'development' | 'results' | 'notifications' | 'overview' | 'guide' | 'announcements' | 'support' | 'moderation' | 'chat' | 'lifecycle' | 'loot' | 'loot-discussion' | 'friends' | 'messages' | 'dice' | 'profile' | 'downtime' | 'documents';
export function cabinetToolPath(tool: CabinetTool, local = false, mode = 'player'): string {
  if (!local || tool === 'documents') return `/test/cabinet/${tool}/`;
  const actor = ['admin','master','test_master'].includes(mode) ? mode : 'player';
  return `/test/preview/${tool === 'reviews' ? 'character-reviews' : tool}/?as=${actor}`;
}
export function diceCharacterPath(character:string,local=false,actor='player'):string{
 const url=new URL(cabinetToolPath('dice',local,actor),'https://local.invalid');
 if(local&&actor==='notary')url.searchParams.set('as',actor);
 url.searchParams.set('character',character);return url.pathname+url.search;
}

export function accountProfilePath(user:string,local=false,actor='player'):string{const u=new URL(cabinetToolPath('profile',local,actor),'https://local.invalid');if(local&&actor==='notary')u.searchParams.set('as',actor);u.searchParams.set('user',user);return u.pathname+u.search;}
