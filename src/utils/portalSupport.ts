export {bugStates,normalizeBugDraft} from '../../supabase/functions/_shared/portalSupport.ts';
export type {BugState,BugDraft,BugAttachment,BugSummary,BugDetail,BugPage,AuditEntry,AuditPage,SupportAction} from '../../supabase/functions/_shared/portalSupport.ts';
export const bugLabels={OPEN:'Открыто',IN_PROGRESS:'В работе',FIXED:'Исправлено',NOT_BUG:'Ошибка не подтверждена',DUPLICATE:'Повторное обращение'} as const;
export function supportPath(id:string,local=false,actor='player'){const p=new URLSearchParams();if(local)p.set('as',['player','master','test_master','admin','notary'].includes(actor)?actor:'player');p.set('bug',id);return(local?'/test/preview/support/':'/test/cabinet/support/')+'?'+p;}
