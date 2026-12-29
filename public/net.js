// Live rooms. Each player repeats one whole record, so a lost message heals itself.
// Three roads, same calls: claude.ai rooms, Supabase broadcast (own website), or two tabs on one computer.
const NET=(()=>{
const SB=window.DUSK_SB||null;// {url, key}: set by the website build, never on claude.ai
const viaClaude=(name,h)=>{let c=null,dead=false,mine=null;
 (async()=>{const r=await window.claude.use('room');if(dead)return;if(!r)return h.link('none');
  for(let i=0;i<4&&!c&&!dead;i++){try{c=await r.join('dusk-'+name)}catch(e){if(e?.code=='not_permitted'||e?.code=='not_granted')return h.link('none');h.link('off');await new Promise(f=>setTimeout(f,1500*(i+1)))}}
  if(!c)return dead||h.link('none');if(dead)return c.leave();
  const end=()=>h.link('off');
  c.onConnection(v=>h.link(v?'on':'off'),end);
  c.onPeers(x=>{for(const p of x.peers)if(!p.sameTab&&p.presence?.r)h.on(p.presence.r);for(const p of x.left)if(!p.sameTab&&p.presence?.r?.cid)h.gone(p.presence.r.cid)},end);
  if(mine)c.presence({r:mine}).catch(()=>{})})().catch(()=>h.link('none'));
 return{send(o){mine=o;c?.presence({r:o}).catch(()=>{})},close(){dead=true;c?.leave().catch(()=>{})}}};
const viaTabs=(name,h)=>{const b=new BroadcastChannel('dusk-'+name);let mine=null,dead=false;const beat=()=>{if(mine&&!dead)b.postMessage(mine)};b.onmessage=e=>{const o=e.data;if(o?.bye)return h.gone(o.bye);h.on(o)};const t=setInterval(beat,1500);setTimeout(()=>dead||h.link('on'),20);
 return{send(o){mine=o;beat()},close(){if(dead)return;if(mine)b.postMessage({bye:mine.cid});dead=true;clearInterval(t);setTimeout(()=>b.close(),100)}}};
const viaSupabase=(name,h)=>{const topic='realtime:ft'+DL.RULES+'-'+name;let ws=null,ref=0,join=null,up=false,mine=null,dead=false,back=0,timers=[];const seen=new Map();
 const tx=(t,event,payload,jr)=>{if(ws?.readyState===1)ws.send(JSON.stringify({topic:t,event,payload,ref:String(++ref),join_ref:jr||null}))};
 const beat=()=>{if(up&&mine)tx(topic,'broadcast',{type:'broadcast',event:'dk',payload:mine},join)};
 const drop=()=>{timers.forEach(clearInterval);timers=[];up=false;if(!dead){h.link('off');setTimeout(open,Math.min(15000,1000*2**back++))}};
 function open(){if(dead)return;const w=ws=new WebSocket(SB.url.replace('https','wss')+'/realtime/v1/websocket?vsn=1.0.0&apikey='+SB.key);let acked=true,gone=false;
  const lost=()=>{if(gone)return;gone=true;clearTimeout(slow);try{w.close()}catch{}if(ws===w)drop()},slow=setTimeout(()=>{if(!up)lost()},12000);
  w.onopen=()=>{join=String(ref+1);tx(topic,'phx_join',{config:{broadcast:{ack:false,self:false},presence:{enabled:false},postgres_changes:[],private:false}},join);
   timers=[setInterval(()=>{if(!acked)return lost();acked=false;tx('phoenix','heartbeat',{})},20000),setInterval(beat,6000),setInterval(()=>{for(const[k,t]of seen)if(Date.now()-t>30000){seen.delete(k);h.gone(k)}},4000)]};
  w.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch{return}if(m.topic=='phoenix'){acked=true;return}if(m.topic!=topic)return;
   if(m.event=='phx_reply'&&m.ref==join){if(m.payload?.status=='ok'){clearTimeout(slow);up=true;back=0;h.link('on');beat()}else lost();return}
   if(m.event=='phx_error'||m.event=='phx_close')return lost();
   if(m.event=='broadcast'&&m.payload?.event=='dk'){const o=m.payload.payload;if(!o||typeof o!='object')return;if(o.bye){seen.delete(o.bye);return h.gone(o.bye)}const nw=!seen.has(o.cid);seen.set(o.cid,Date.now());h.on(o);if(nw)beat()}};
  w.onclose=w.onerror=lost}
 open();
 return{send(o){mine=o;beat()},close(){if(dead)return;if(mine)tx(topic,'broadcast',{type:'broadcast',event:'dk',payload:{bye:mine.cid}},join);dead=true;timers.forEach(clearInterval);const w=ws;setTimeout(()=>{try{w.close()}catch{}},200)}}};
return{open:(name,h)=>(window.claude?.use?viaClaude:SB?viaSupabase:viaTabs)(name,h),home:()=>window.claude?.use?'https://claude.ai/artifact/WXDrmZUGzz1HRycg6rDjZT':location.origin+location.pathname}})();
