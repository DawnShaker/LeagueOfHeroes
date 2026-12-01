export class SupportError extends Error {
  readonly status: number;
  constructor(message: string, status=400) {
    super(message);
    this.status=status;
  }
}
export const bugStates=['OPEN','IN_PROGRESS','FIXED','NOT_BUG','DUPLICATE'] as const;
export type BugState=typeof bugStates[number];
export type SupportAction='list'|'detail'|'create'|'triage'|'audit';
export interface BugAttachment{name:string;mime:'image/png'|'image/jpeg'|'image/webp';data:string}
export interface BugDraft{title:string;steps:string;expected:string;actual:string;page:string;attachments:BugAttachment[]}
export interface BugSummary{id:string;title:string;author:string;status:BugState;revision:number;created_at:string;updated_at:string}
export interface BugEvent{id:string;status:BugState;note:string;reviewer:string;created_at:string}
export interface BugDetail {
  can_manage: boolean;
  can_audit: boolean;
  item: BugSummary & BugDraft & { history: BugEvent[] };
}
export interface BugPage{can_manage:boolean;can_audit:boolean;items:BugSummary[];total:number;offset:number;more:boolean}
export interface AuditEntry{id:string;kind:string;action:string;actor:string;object_id:string;created_at:string;changes:Record<string,unknown>}
export interface AuditPage{items:AuditEntry[];total:number;offset:number;more:boolean}
const fail=():never=>{throw new SupportError('Проверьте поля обращения и повторите отправку.');};
function obj(v:unknown):Record<string,unknown>{if(!v||typeof v!=='object'||Array.isArray(v))return fail();return v as Record<string,unknown>;}
function text(v:unknown,min:number,max:number){if(typeof v!=='string'||v.trim().length<min||v.trim().length>max)return fail();return v.trim();}
function keys(o:Record<string,unknown>,allowed:string[]){if(Object.keys(o).some(k=>!allowed.includes(k)))fail();}
function uuid(v:unknown){const s=text(v,36,36);if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s))fail();return s;}
function integer(v:unknown,max=2147483647){if(!Number.isSafeInteger(v)||Number(v)<0||Number(v)>max)return fail();return v as number;}
function state(v:unknown){if(!bugStates.includes(v as BugState))return fail();return v as BugState;}
function displayName(v:unknown,fallback:string){return typeof v==='string'&&v.trim()?v.trim().slice(0,300):fallback;}
export function normalizeBugDraft(value:unknown):BugDraft{
 const o=obj(value);keys(o,['title','steps','expected','actual','page','attachments']);const page=text(o.page??'',0,500);if(page&&(!page.startsWith('/')||page.startsWith('//')||/[?#\\\s\u0000-\u001f]/.test(page)))throw new SupportError('Укажите только путь страницы без адреса сайта, параметров и токенов.');
 if(!Array.isArray(o.attachments)||o.attachments.length>3)throw new SupportError('Добавьте не более трёх скриншотов.');
 const attachments=o.attachments.map(v=>{const a=obj(v);keys(a,['name','mime','data']);const name=text(a.name,1,200),mime=a.mime,data=text(a.data,1,5333336);if(!['image/png','image/jpeg','image/webp'].includes(String(mime))||data.length%4||!/^[A-Za-z0-9+/]+={0,2}$/.test(data))throw new SupportError('Скриншот должен быть PNG, JPEG или WebP до 4 МБ.');let binary:string;try{binary=atob(data);}catch{return fail();}const png=binary.startsWith('\x89PNG\r\n\x1a\n'),jpeg=binary.startsWith('\xff\xd8\xff'),webp=binary.startsWith('RIFF')&&binary.slice(8,12)==='WEBP';if(binary.length>4000000||!(mime==='image/png'?png:mime==='image/jpeg'?jpeg:webp))throw new SupportError('Содержимое скриншота не соответствует формату PNG, JPEG или WebP.');return{name,mime: mime as BugAttachment['mime'],data};});
 return{title:text(o.title,5,200),steps:text(o.steps,5,10000),expected:text(o.expected,3,10000),actual:text(o.actual,3,10000),page,attachments};
}
export function parseSupportCommand(value:unknown){const o=obj(value);keys(o,['action','payload']);const p=obj(o.payload??{}),action=o.action as SupportAction;let name:string,args:Record<string,unknown>;
 if(action==='list'){keys(p,['scope','status','query','offset']);const scope=p.scope??'mine',status=p.status??'all';if(!['mine','all'].includes(String(scope))||!(status==='all'||bugStates.includes(status as BugState)))fail();name='portal_support_list';args={p_scope:scope,p_status:status,p_query:text(p.query??'',0,200),p_offset:integer(p.offset??0)};}
 else if(action==='detail'){keys(p,['id']);name='portal_support_get';args={p_id:uuid(p.id)};}
 else if(action==='create'){keys(p,['request_id','data']);name='portal_support_mutate';args={p_action:action,p_payload:{request_id:uuid(p.request_id),data:normalizeBugDraft(p.data)}};}
 else if(action==='triage'){
  keys(p,['request_id','id','revision','status','note']);
  const status = state(p.status);
  name='portal_support_mutate';
  args={p_action:action,p_payload:{request_id:uuid(p.request_id),id:uuid(p.id),revision:integer(p.revision),status,note:text(p.note,3,5000)}};
 }
 else if(action==='audit'){keys(p,['kind','offset']);const kind=p.kind??'all';if(!['all','support'].includes(String(kind)))fail();name='portal_support_audit';args={p_kind:kind,p_offset:integer(p.offset??0)};}
 else return fail();return{action,name,args};
}
// Present an explicit public shape, even if a database function accidentally returns extra fields.
function summary(v:unknown):BugSummary{const o=obj(v);return{id:uuid(o.id),title:text(o.title,5,200),author:displayName(o.author,'Игрок'),status:state(o.status),revision:integer(o.revision),created_at:text(o.created_at,1,100),updated_at:text(o.updated_at,1,100)};}
export function presentSupportResult(action:SupportAction,value:unknown):BugPage|BugDetail|AuditPage|{id:string;duplicate:boolean}{const o=obj(value);
 if(action==='create'||action==='triage')return{id:uuid(o.id),duplicate:o.duplicate===true};
 if(action==='detail'){const item=obj(o.item);if(!Array.isArray(item.history)||typeof o.can_manage!=='boolean')return fail();const data=normalizeBugDraft({title:item.title,steps:item.steps,expected:item.expected,actual:item.actual,page:item.page,attachments:item.attachments});return{can_manage:o.can_manage,can_audit:typeof o.can_audit==='boolean'?o.can_audit:o.can_manage,item:{...summary(item),...data,history:item.history.map(v=>{const h=obj(v);return{id:uuid(h.id),status:state(h.status),note:text(h.note,3,5000),reviewer:displayName(h.reviewer,'Администратор'),created_at:text(h.created_at,1,100)};})}};}
 if(!Array.isArray(o.items)||typeof o.more!=='boolean')return fail();const pagination={total:integer(o.total),offset:integer(o.offset),more:o.more};
 if(action==='audit')return{...pagination,items:o.items.map(v=>{const a=obj(v);return{id:uuid(a.id),kind:text(a.kind,1,40),action:text(a.action,1,30),actor:displayName(a.actor,'Система'),object_id:text(a.object_id,1,100),created_at:text(a.created_at,1,100),changes:obj(a.changes)};})};
 if(typeof o.can_manage!=='boolean')return fail();return{...pagination,can_manage:o.can_manage,can_audit:typeof o.can_audit==='boolean'?o.can_audit:o.can_manage,items:o.items.map(summary)};
}
