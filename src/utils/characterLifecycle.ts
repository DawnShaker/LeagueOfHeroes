import{parseLifecycleCommand,presentLifecycleResult}from'../../supabase/functions/_shared/characterLifecycle.ts';
import type{LifecycleAction}from'../../supabase/functions/_shared/characterLifecycle.ts';
import{isLocalAuthBypassEnabled,testAccountSupabase}from'./testAccount';import{withPrivateSession}from'./privateSession';
export{lifecycleLabels}from'../../supabase/functions/_shared/characterLifecycle.ts';export type{LifecycleAction,LifecyclePage,LifecycleDetail,LifecycleHero,CharacterState}from'../../supabase/functions/_shared/characterLifecycle.ts';
export type LifecycleTransport=(action:LifecycleAction,payload:Record<string,unknown>)=>Promise<unknown>;
export async function lifecycleRequest<T>(action:LifecycleAction,payload:Record<string,unknown>={},transport?:LifecycleTransport):Promise<T>{return withPrivateSession(async()=>{
 const command=parseLifecycleCommand({action,payload});let data:unknown;
 if(transport)data=await transport(action,payload);else if(isLocalAuthBypassEnabled){const actor=new URLSearchParams(location.search).get('as')??'player',response=await fetch('/__local-reviews/lifecycle',{method:'POST',headers:{'Content-Type':'application/json','x-local-preview-user':actor},body:JSON.stringify({action,payload})});data=await response.json();if(!response.ok)throw Object.assign(new Error((data as{error:string}).error),{status:response.status});}
 else{if(!testAccountSupabase)throw new Error('Войдите в аккаунт.');const result=await testAccountSupabase.rpc(command.name,command.args);if(result.error)throw Object.assign(new Error(result.error.message||'Не удалось изменить состояние персонажа.'),{status:result.error.code==='42501'?403:409});data=result.data;}
 return presentLifecycleResult(action,data)as T;
 });}
