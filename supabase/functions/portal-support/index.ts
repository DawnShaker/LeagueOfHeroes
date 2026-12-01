import {createClient} from 'npm:@supabase/supabase-js@2.110.8';import {createSupportHandler} from './handler.ts';
const url=Deno.env.get('SUPABASE_URL')!,key=Deno.env.get('SUPABASE_ANON_KEY')!,client=(token:string)=>createClient(url,key,{global:{headers:{Authorization:token}},auth:{persistSession:false,autoRefreshToken:false}});
Deno.serve(createSupportHandler({async authenticate(token){const{data,error}=await client(token).auth.getUser();return !error&&!!data.user;},async rpc(token,name,args){const{data,error}=await client(token).rpc(name,args);return{data,error};}}));
