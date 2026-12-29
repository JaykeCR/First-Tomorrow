// Accounts and cloud saves, on Supabase. Live rooms are in net.js. The key below is the public one: the database's own rules guard each save.
window.DUSK_SB={url:'https://ulapgpayemgknlldfcrp.supabase.co',key:'sb_publishable_1rreiJr5qoGHV9-nt0ufsw_FTM9vJkN'};
const SB=(()=>{
const URL_=DUSK_SB.url,PUB=DUSK_SB.key,AK='ft-auth';
const load=()=>{try{const o=JSON.parse(localStorage.getItem(AK));return o?.refresh_token&&o.user?.id?o:null}catch{return null}};
const keep=o=>{try{o?localStorage.setItem(AK,JSON.stringify(o)):localStorage.removeItem(AK)}catch{}mem=o;return o};
let mem=load();
class Err extends Error{constructor(status,code,m){super(m);this.status=status;this.code=code}}
async function call(path,body,token,opt={}){
 const r=await fetch(URL_+path,{method:opt.method||'POST',headers:{apikey:PUB,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:body===undefined?undefined:JSON.stringify(body),keepalive:!!opt.keepalive});
 const t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch{}
 if(!r.ok)throw new Err(r.status,j?.error_code||j?.code||'',j?.msg||j?.message||j?.error_description||'Something went wrong.');
 return j}
const pack=j=>keep({access_token:j.access_token,refresh_token:j.refresh_token,at:Date.now()+(j.expires_in||3600)*1000,user:{id:j.user.id,email:j.user.email||''}});
// One tab refreshes at a time; the others pick up what it stored.
const locked=f=>navigator.locks?navigator.locks.request('ft-auth',f):f();
async function token(){
 if(!mem)return null;if(mem.at-Date.now()>60000)return mem.access_token;
 return locked(async()=>{const o=load();if(!o){mem=null;return null}mem=o;if(o.at-Date.now()>60000)return o.access_token;
  try{return pack(await call('/auth/v1/token?grant_type=refresh_token',{refresh_token:o.refresh_token})).access_token}
  catch(e){if(e.status>=400&&e.status<500&&e.status!=429)keep(null);throw e}})}
const say=e=>({invalid_credentials:'That email and password don\u2019t match an account.',user_already_exists:'That email already has an account. Sign in instead.',email_exists:'That email already has an account. Sign in instead.',weak_password:'Pick a longer or less common password.',email_address_invalid:'That email address doesn\u2019t look right.',validation_failed:'Check the email address and password.',email_not_confirmed:'Confirm your email first, using the link we sent you.',email_address_not_authorized:'New accounts aren\u2019t open yet. Your progress is still saved on this device.',signup_disabled:'New accounts aren\u2019t open yet. Your progress is still saved on this device.',over_request_rate_limit:'Too many tries. Wait a few minutes.',over_email_send_rate_limit:'Too many sign-ups right now. Try again in an hour.'}[e.code]||(e.status?'That didn\u2019t work. Try again in a moment.':'No connection. Check your internet and try again.'));
return{
 user:()=>mem?.user||null,say,
 async signIn(email,password){return pack(await call('/auth/v1/token?grant_type=password',{email,password})).user},
 // Gives null when the address has to be confirmed before the first sign-in.
 async signUp(email,password){const j=await call('/auth/v1/signup',{email,password});return j?.access_token?pack(j).user:null},
 async signOut(){const t=mem?.access_token;keep(null);if(t)call('/auth/v1/logout?scope=local',{},t).catch(()=>{})},
 async read(){const t=await token();if(!t)throw new Err(401,'','');const j=await call('/rest/v1/saves?select=data,rev',undefined,t,{method:'GET'});return j[0]||null},
 // Resolves to `rev`, or -1 when another device saved since `base`.
 async write(data,rev,base,force=false,keepalive=false){const t=keepalive?mem?.access_token:await token();if(!t)throw new Err(401,'','');return Number(await call('/rest/v1/rpc/save_game',{p_data:data,p_rev:rev,p_base:base,p_force:force},t,{keepalive}))}
}})();
