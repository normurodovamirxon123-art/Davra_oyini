document.head.insertAdjacentHTML('beforeend',`<style>.msg{margin:12px 0;padding:10px 14px;border-radius:22px;border:2px solid var(--b);background:#ffffff14;overflow-wrap:anywhere;width:fit-content;max-width:88%}.me{margin-left:auto}.msg b{cursor:pointer;font-size:13px}
.f1{border-color:#e8b923;box-shadow:0 0 10px #e8b92380}.f2{border-color:#ff6a00;background:linear-gradient(135deg,#ff6a0040,#ff004020);box-shadow:0 0 14px #ff6a00}.f3{border-color:#7fdcff;background:linear-gradient(135deg,#7fdcff40,#ffffff10);box-shadow:0 0 14px #7fdcff}.f4{border:3px double #ffd94a;background:linear-gradient(135deg,#5c4100,#1a1300);color:#ffe58a;box-shadow:0 0 18px #ffcf40;font-weight:700}.f4 b:before{content:"👑 "}
#msgs{height:50vh;overflow-y:auto}</style>`);
const FR=[['Oddiy',1],['Tilla',3],['Olov',5],['Muz',8],['Shoh',12]],okid=i=>/^u[a-z0-9]+$/.test(i);
let level=1,botT;
const sync0=sync;
sync=function(){sync0();if(!S||S.phase=='lobby'||S.result)return;clearTimeout(botT);botT=setTimeout(bots,900)};
function bots(){if(!S||S.result||S.phase=='lobby')return;let changed=false;
 S.players.forEach((p,i)=>{if(!p.bot||!p.alive||S.result)return;const L=p.lvl;
  if(S.game=='top'){if(p.vote==null){p.vote=Math.random()<[.35,.6,.85][L]?S.q.a:rnd(S.q.o.filter(o=>o!==S.q.a));changed=true}return}
  if(p.vote!=null||(S.phase=='night'&&p.role!='mafiya'))return;
  if(S.game=='bunker'&&!p.open.length){p.open.push(0)}
  let t=[...S.players.keys()].filter(j=>j!=i&&S.players[j].alive);
  if(p.role=='mafiya')t=t.filter(j=>S.players[j].role!='mafiya');
  let smart=[];if(S.game=='bunker'||p.role=='mafiya')smart=t.filter(j=>!S.players[j].bot);else if(p.role=='fuqaro')smart=t.filter(j=>['josus','mafiya'].includes(S.players[j].role));
  p.vote=+rnd(smart.length&&Math.random()<[0,.4,.75][L]?smart:t);changed=true});
 if(changed){sync0()}}
function addBot(l){if(S.players.length>=12)return;const n=S.players.filter(p=>p.bot).length+1;S.players.push({name:'🤖 Bot '+n+' ('+['oson','o’rta','qiyin'][l]+')',key:'bot'+n,bot:true,lvl:l,alive:true,on:true});sync()}
const draw1=draw;
draw=function(){draw1();if(S&&V.phase=='lobby')app.insertAdjacentHTML('beforeend','<div class="c"><h3>🤖 Odam yetmasa, bot qo’shing</h3>'+['Oson','O’rta','Qiyin'].map((t,i)=>`<button class="w" onclick="addBot(${i})">${t} bot</button>`).join('')+'</div>')};
const award0=award;
award=function(g,n){award0(g,V&&V.players.some(p=>p.name.startsWith('🤖'))?Math.round(n/2):n)};
const api=(path,method,body,q='')=>fetch(DB+'/'+path+'.json'+q,method?{method,body:JSON.stringify(body)}:{}).then(r=>{if(!r.ok)throw 0;return r.json()});
const back='<button class="w" onclick="home()">Bosh sahifa</button>';
let chatId=0;
function openChat(to,toName){if(!DB)return;const path=to?'dm/'+[P.id,to].sort().join('_'):'chat',id=++chatId;level=lvl();
 app.innerHTML=`<div class="c"><h3>${to?'✉️ '+esc(toName):'🌍 Global chat'}</h3><small>${to?'Diqqat: bu xabarlar to’liq maxfiy emas.':'Ismni bossangiz, shaxsiy yozasiz.'}</small><div id="msgs">Yuklanmoqda…</div><select id="fr" onchange="P.fr=+this.value;save()">${FR.map(([t,n],i)=>`<option value="${i}" ${n>level?'disabled':''} ${P.fr==i?'selected':''}>${t} ramka${n>level?' 🔒 '+n+'-level':''}</option>`).join('')}</select><input id="tx" maxlength="200" placeholder="Xabar yozing"><button class="w p" id="go">Yuborish</button></div>${back}`;
 let last='';
 const load=async()=>{if(id!=chatId||!$('#msgs'))return clearInterval(timerId);try{const d=await api(path,0,0,'?orderBy="$key"&limitToLast=50')||{},j=JSON.stringify(d),box=$('#msgs');if(!box||j==last)return;last=j;
  box.innerHTML=Object.values(d).map(m=>`<div class="msg f${(m.f|0)%5} ${m.id==P.id?'me':''}"><b data-id="${okid(m.id)?m.id:''}" data-n="${esc(m.n)}">${esc(m.a)} ${esc(m.n)}</b><br>${esc(m.x)}</div>`).join('')||'Hali xabar yo’q.';box.scrollTop=box.scrollHeight;
  if(!to)box.querySelectorAll('b').forEach(b=>b.onclick=()=>b.dataset.id&&b.dataset.id!=P.id&&openChat(b.dataset.id,b.dataset.n))}catch(e){if($('#msgs'))$('#msgs').textContent='Chat ochilmadi. Firebase qoidalarini tekshiring.'}};
 const timerId=setInterval(load,3000);load();
 $('#go').onclick=async()=>{const x=$('#tx').value.trim();if(!x)return;$('#tx').value='';try{await api(path,'POST',{id:P.id,n:P.name,a:P.av,f:P.fr||0,x});
  if(to){await api('inbox/'+to+'/'+P.id,'PUT',{n:P.name,a:P.av,t:Date.now()});await api('inbox/'+P.id+'/'+to,'PUT',{n:toName.slice(0,20),a:'✉️',t:Date.now()})}load()}catch(e){$('#tx').value=x}}}
async function inbox(){chatId++;app.innerHTML='<div class="c">Yuklanmoqda…</div>';let d={};try{d=await api('inbox/'+P.id)||{}}catch(e){}
 const l=Object.entries(d).filter(([i])=>okid(i)).sort((a,b)=>b[1].t-a[1].t);
 app.innerHTML=`<div class="c"><h3>✉️ Xabarlarim</h3>${l.map(([i,m])=>`<button class="w" data-id="${i}" data-n="${esc(m.n)}">${esc(m.a)} ${esc(m.n)}</button>`).join('')||'<p>Hali yozishma yo’q. Global chatda ismni bosing.</p>'}</div>${back}`;
 app.querySelectorAll('button[data-id]').forEach(b=>b.onclick=()=>openChat(b.dataset.id,b.dataset.n))}
const home1=home;
home=function(m){chatId++;home1(m);if(P)app.firstElementChild.insertAdjacentHTML('beforeend','<button class="w" onclick="openChat()">🌍 Global chat</button><button class="w" onclick="inbox()">✉️ Xabarlarim</button>')};
home();
const draw2=draw;
draw=function(){draw2();app.insertAdjacentHTML('beforeend','<button class="w" onclick="quit()">🚪 Bosh sahifaga chiqish</button>')};
function quit(){if(confirm(S?'Xonani siz ochgansiz. Chiqsangiz, o’yin hamma uchun tugaydi. Chiqasizmi?':'O’yindan chiqasizmi?')){peer?.destroy();location.reload()}}
