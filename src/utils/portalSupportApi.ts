import { withPrivateSession } from './privateSession';
import {isLocalAuthBypassEnabled,testAccountSupabase} from './testAccount';import type {SupportAction} from './portalSupport';
export type SupportTransport=(action:SupportAction,payload:Record<string,unknown>)=>Promise<unknown>;
export async function supportRequest<T>(action:SupportAction,payload:Record<string,unknown>={},transport?:SupportTransport):Promise<T>{
 return withPrivateSession(async () => {
 if(transport)return await transport(action,payload) as T;
 if(isLocalAuthBypassEnabled){const raw=new URLSearchParams(location.search).get('as')??'player',actor=['player','master','test_master','admin','notary'].includes(raw)?raw:'player';const r=await fetch('/__local-reviews/support',{method:'POST',headers:{'Content-Type':'application/json','x-local-preview-user':actor},body:JSON.stringify({action,payload})}),data=await r.json().catch(()=>({error:'Запустите локальное превью командой npm run preview:local.'}));if(!r.ok)throw Object.assign(new Error(data.error??'Обращения временно недоступны.'),{status:r.status});return data;}
 if(!testAccountSupabase)throw new Error('Войдите в аккаунт для отправки обращения.');const{data:session}=await testAccountSupabase.auth.getSession();if(!session.session)throw Object.assign(new Error('Войдите в аккаунт заново.'),{status:401});const{data,error}=await testAccountSupabase.functions.invoke('portal-support',{body:{action,payload}});if(error){let message='Обращения временно недоступны. Повторите попытку.';if(error.context instanceof Response)try{message=(await error.context.clone().json()).error??message;}catch{}throw Object.assign(new Error(message),{status:error.context instanceof Response?error.context.status:503});}return data as T;

 });
}
