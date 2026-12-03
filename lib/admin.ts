import {createClient} from '@supabase/supabase-js';
export const adminReady=()=>!!(process.env.SUPABASE_URL&&process.env.SUPABASE_SERVICE_ROLE_KEY&&process.env.SUPABASE_ANON_KEY&&process.env.ADMIN_USER_ID);
export function serverDB(){return createClient(process.env.SUPABASE_URL!,process.env.SUPABASE_SERVICE_ROLE_KEY!,{auth:{persistSession:false,autoRefreshToken:false}});}
export function authClient(){return createClient(process.env.SUPABASE_URL!,process.env.SUPABASE_ANON_KEY!,{auth:{persistSession:false,autoRefreshToken:false}});}
export async function authorised(req:Request){if(!adminReady())return false;const header=req.headers.get('authorization')||'';if(!header.startsWith('Bearer ')||header.length>8192)return false;try{const {data,error}=await authClient().auth.getUser(header.slice(7));return !error&&!!data.user&&data.user.id===process.env.ADMIN_USER_ID;}catch{return false;}}
