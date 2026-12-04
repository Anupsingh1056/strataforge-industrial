import type {SupabaseClient} from '@supabase/supabase-js';
type Enquiry={id:string;kind:string;email:string};
async function send(to:string,subject:string,text:string,key:string):Promise<string>{
 try{const res=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':key},body:JSON.stringify({from:process.env.EMAIL_FROM,to:[to],subject,text}),signal:AbortSignal.timeout(8000)});
 if(!res.ok){console.error('Notification provider rejected request',{status:res.status,reference:key});return 'failed';}
 return 'accepted';
 }catch{console.error('Notification provider unavailable',{reference:key});return 'failed';}
}
export async function notifyEnquiry(db:SupabaseClient,row:Enquiry){
 const admin=!!(process.env.RESEND_API_KEY&&process.env.EMAIL_FROM&&process.env.ADMIN_EMAIL);
 const customer=!!(process.env.RESEND_API_KEY&&process.env.EMAIL_FROM&&process.env.ENABLE_CUSTOMER_EMAILS==='true');
 if(!admin){
 const missing=['RESEND_API_KEY','EMAIL_FROM','ADMIN_EMAIL'].filter(key=>!process.env[key]?.trim());
 console.warn('Admin notification not configured',{reference:row.id,missing});
 const result=await db.from('enquiries').update({admin_email_status:'config_missing'}).eq('id',row.id).in('admin_email_status',['not_attempted','config_missing']);
 if(result.error)console.error('Notification configuration status write failed',{reference:row.id,code:result.error.code});
 }
 if(!admin&&!customer)return;
 const {data:claimed,error}=await db.rpc('claim_enquiry_notification',{p_id:row.id,p_admin:admin,p_customer:customer});
 if(error||!claimed){if(error){console.error('Notification claim failed',{reference:row.id,code:error.code});const updates:Record<string,string>={};if(admin)updates.admin_email_status='claim_failed';if(customer)updates.customer_email_status='claim_failed';await db.from('enquiries').update(updates).eq('id',row.id).is('notification_attempted_at',null);}return;}
 const label=row.kind==='supplier'?'Supplier registration':'Quotation enquiry';
 const work:Promise<void>[]=[];
 if(admin)work.push((async()=>{const status=await send(process.env.ADMIN_EMAIL!, 'StrataForge: New '+label, 'A new '+label.toLowerCase()+' has been saved.\nReference: '+row.id+'\nSign in to your private StrataForge admin dashboard to review the details.',row.id+'/admin');const result=await db.from('enquiries').update({admin_email_status:status}).eq('id',row.id);if(result.error)console.error('Admin email status write failed',{reference:row.id});})());
 if(customer)work.push((async()=>{const status=await send(row.email,'StrataForge: Enquiry received','Thank you for contacting StrataForge Industrial.\nYour '+label.toLowerCase()+' has been received for review.\nReference: '+row.id+'\nThis acknowledgement is not a quotation or a commitment to supply. Please do not send confidential drawings until a secure transfer method has been agreed.',row.id+'/customer');const result=await db.from('enquiries').update({customer_email_status:status}).eq('id',row.id);if(result.error)console.error('Customer email status write failed',{reference:row.id});})());
 await Promise.allSettled(work);
}