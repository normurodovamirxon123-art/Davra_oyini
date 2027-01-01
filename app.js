const $=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}};
const rnd=a=>a[Math.random()*a.length|0],mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const key=store('key')||Math.random().toString(36).slice(2);store('key',key);

const GAMES={
  bunker:['🛡️ Bunker','Bunkerga faqat yarmi sig’adi. O’zingizning keraklingizni isbotlang.'],
  spy:['🕵️ Josus','Bir kishi joyni bilmaydi. Uni toping.'],
  mafia:['🎭 Mafiya','Tunda mafiya harakat qiladi, kunduzi shahar hukm qiladi.'],
  imp:['👽 Impostor','Hamma so’zni biladi, impostor esa faqat mavzuni. Uni fosh qiling.'],
  soz:['🤫 Yashirin so’z','Bir kishining so’zi boshqacha. Kimligini o’zi ham bilmaydi.'],
  top:['🧩 Topishmoq','Noto’g’ri javob bergan chiqib ketadi. Oxirigacha qoling.']
};

const RULES={
  bunker:['Har bir o’yinchiga maxfiy kartalar (kasb, yosh, sog’lik, hobbi, buyum, sir) beriladi.','Bunkerda faqat yarmi sig’adi. Navbat bilan o’z kartangizni oching va nega foydali ekaningizni isbotlang.','Har raundda muhokama qilib, 1 kishini ovoz bilan chiqarasiz.','Bunkerga sig’adiganlar qolganda o’yin tugaydi.'],
  spy:['Hamma o’yinchiga bir xil joy ko’rsatiladi, faqat 1 kishi — Josusga joy aytilmaydi.','Navbat bilan bir-biringizga joy haqida savol bering (lekin joyni to’g’ridan-to’g’ri oshkor qilmang!).','Muhokama qilib, Josus deb o’ylagan kishiga ovoz bering.','Josus topilsa — qolganlar yutadi; oxirigacha bilinmasa — Josus yutadi.'],
  mafia:['4+ o’yinchidan boshlab tunda Mafiya yashirincha 1 kishini nishonga oladi.','Kunduzi hamma muhokama qiladi va shubhali o’yinchiga ovoz beradi.','Barcha Mafiya chiqarilsa — tinch aholi yutadi. Mafiya soni tinch aholiga tenglashsa — Mafiya yutadi.'],
  imp:['Hamma o’yinchiga bir xil so’z va mavzu beriladi.','Impostor esa faqat mavzuni biladi, so’zni bilmaydi.','Navbat bilan bittadan ishora so’z ayting va muhokamadan keyin Impostorga ovoz bering.'],
  soz:['Devor ortida deyarli hamma bir xil so’z oladi, 1 kishining so’zi esa o’xshash, lekin boshqacha (masalan, Choy / Qahva).','Hech kim o’zining so’zi boshqacha ekanini oldindan bilmaydi!','Navbat bilan ishora so’z ayting va boshqa so’zli kishini toping.'],
  top:['Ekranda mantiqiy topishmoq va 3 ta variant chiqadi.','Har kim o’z telefonida yashirincha javob tanlaydi.','Xona egasi javoblarni tekshirgach, noto’g’ri javob berganlar o’yindan chiqadi (hech kim topmasa hamma qoladi).']
};

const W={Meva:['Olma','Anor','Uzum','Qovun','Shaftoli'],Hayvon:['Sher','Tuya','Fil','Bo’ri','Quyon'],Taom:['Palov','Somsa','Manti','Norin','Lag’mon'],Shahar:['Samarqand','Buxoro','Xiva','Toshkent','Namangan']};
const PAIR=[['Choy','Qahva'],['Mushuk','Yo’lbars'],['Qovun','Tarvuz'],['Somsa','Manti'],['Poyezd','Metro'],['Quyosh','Oy'],['Daryo','Ko’l']];
const Q=[['Qo’li yo’q, oyog’i yo’q, eshik ochadi.','Shamol','Suv','Tutun'],['Olgan sari kattalashadigan narsa nima?','Chuqur','Qarz','Tosh'],['2, 4, 8, 16, keyingisi?','32','24','30'],['Tishi bor, lekin tishlamaydi.','Taroq','Qaychi','Pichoq'],['Bir yilda nechta oyda 28 kun bor?','12','1','2'],['Ho’l bo’lgan sari quritadigan narsa?','Sochiq','Bulut','Sovun'],['Otamning o’g’li, lekin akam ham, ukam ham emas. U kim?','Men o’zim','Amakim','Tog’am'],['5 ta mashina 5 daqiqada 5 ta detal yasaydi. 100 ta mashina 100 ta detalni necha daqiqada yasaydi?','5','100','20'],['Gapirsang, yo’qoladigan narsa?','Sukunat','Ovoz','Sir qutisi'],['Kechasi keladi, lekin chaqirilmaydi; kunduzi yo’qoladi, lekin o’g’irlanmaydi.','Yulduzlar','Soya','Chiroq']];
const B={Kasb:['Shifokor','Oshpaz','Muhandis','Fermer','O’qituvchi','Bloger','Elektrik','Quruvchi','Psixolog','Uchuvchi','Tikuvchi','Kimyogar','Qo’shiqchi','Veterinar'],Yosh:['18','22','27','31','36','42','48','55','63','70'],'Sog’lik':['Mutlaqo sog’lom','Ko’zi xira','Allergiyasi bor','Sportchi','Uyqusizlik','Tez charchaydi','Qulog’i og’ir'],Hobbi:['Baliq ovi','Bog’dorchilik','Shaxmat','Radio yasash','Raqs','Ovchilik','Pazandachilik'],Buyum:['Dorilar qutisi','Urug’ xaltasi','Gitara','Asboblar to’plami','Fonar','Suv filtri','Kitoblar','Mushuk'],'Sir':['Karate biladi','Qorong’idan qo’rqadi','Xurrak otadi','5 tilda gapiradi','Suzishni bilmaydi','Hazilkash','Hamshiralik kursini o’qigan']};
const ST=['Yer yuziga ulkan meteorit tushmoqda.','Noma’lum virus tarqaldi.','Muzlik davri boshlandi.','Butun dunyoni suv bosdi.'];
const PL=['Maktab','Samolyot','Kasalxona','Bozor','To’yxona','Stadion','Kosmik stansiya','Kutubxona','Plyaj','Muzey'];

let peer,conn,S,conns={},V,myName=store('name')||'',openTm,draftMsg='';
const PEER_CFG={secure:true,debug:1,config:{iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'},{urls:'stun:global.stun.twilio.com:3478'}]}};

function notify(t){
  if(typeof toast==='function')return toast(t);
  const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),3000);
}
function showRules(k){
  const g=GAMES[k],r=RULES[k]||[];
  const bg=document.createElement('div');bg.className='modal-bg';
  bg.innerHTML=`<div class="c modal"><h3>${g[0]} — qoidalari</h3><small>${g[1]}</small><ul>${r.map(x=>`<li>${x}</li>`).join('')}</ul><button class="w p" id="clm">Tushunarli</button></div>`;
  document.body.append(bg);
  const close=()=>bg.remove();
  bg.onclick=e=>{if(e.target===bg)close()};
  bg.querySelector('#clm').onclick=close;
}
function copyCode(c){
  const txt=String(c);
  if(navigator.clipboard?.writeText)navigator.clipboard.writeText(txt).then(()=>notify('Kod nusxalandi: '+txt)).catch(()=>notify('Kod: '+txt));
  else notify('Kod: '+txt);
}
function shareRoom(c,g){
  const url=location.origin+location.pathname+'?join='+c;
  const text=`Davra — ${GAMES[g][0]} o’yiniga qo’shiling! Xona kodi: ${c}`;
  if(navigator.share)navigator.share({title:'Davra — do’stlar o’yini',text,url}).catch(()=>{});
  else if(navigator.clipboard?.writeText)navigator.clipboard.writeText(text+'\n'+url).then(()=>notify('Taklif havolasi nusxalandi!')).catch(()=>notify('Havola: '+url));
  else notify(text);
}

function deal(){const n=S.players.length,g=S.game;S.phase='play';S.result='';S.log='';S.cap=Math.floor(n/2);S.tie=false;
 const order=mix([...Array(n).keys()]),place=rnd(PL),deck={};for(const k in B)deck[k]=mix(B[k]);
 S.players.forEach(p=>{p.alive=true;p.open=[];p.vote=null;p.role=''});
 S.players.forEach((p,i)=>{if(g=='bunker')p.cards=Object.keys(B).map(k=>[k,deck[k][i%deck[k].length]]);});
 if(g=='bunker')S.story=rnd(ST)+' Bunkerda '+S.cap+' kishilik joy bor.';
 if(g=='spy'){S.story='Navbat bilan savol bering, keyin ovoz bering.';order.forEach((x,i)=>{const p=S.players[x];p.role=i?'fuqaro':'josus';p.cards=[['Sizning kartangiz',i?'Joy: '+place:'Siz JOSUSSIZ! Joyni taxmin qiling']]})}
 if(g=='imp'||g=='soz'){const t=rnd(Object.keys(W)),w=rnd(W[t]),pr=mix(rnd(PAIR));S.story='Navbat bilan bittadan ishora so’z ayting, keyin ovoz bering.';order.forEach((x,i)=>{const p=S.players[x];p.role=i?'fuqaro':'josus';p.cards=[['So’z',g=='soz'?'So’zingiz: '+pr[i?0:1]:i?'So’z: '+w+' (mavzu: '+t+')':'Siz IMPOSTORSIZ! Mavzu: '+t]]})}
 if(g=='top'){S.qs=mix(Q);S.story='To’g’ri javobni tanlang. Boshqalarga aytmang!';S.players.forEach(p=>p.cards=[]);ask1()}
 if(g=='mafia'){S.phase=n<4?'play':'night';S.story='Faqat ovoz berish bilan emas, gaplashib toping.';const m=Math.max(1,Math.floor(n/4));order.forEach((x,i)=>{const p=S.players[x];p.role=i<m?'mafiya':'fuqaro';p.cards=[['Rolingiz',i<m?'🔫 Mafiya':'🙂 Tinch aholi']]})}}
function ask1(){const q=S.qs.pop();S.q={t:q[0],a:q[1],o:mix(q.slice(1))}}
function check(){const al=S.players.filter(p=>p.alive),ok=al.filter(p=>p.vote===S.q.a);
 S.log='To’g’ri javob: '+S.q.a+'. ';
 if(ok.length){al.forEach(p=>{if(p.vote!==S.q.a){p.alive=false;S.log+=p.name+' chiqdi. '}})}else S.log+='Hech kim topmadi, hamma qoladi.';
 S.players.forEach(p=>p.vote=null);
 const left=S.players.filter(p=>p.alive);if(left.length==1||!S.qs.length)S.result=S.log+'G’olib: '+left.map(p=>p.name).join(', ');else ask1()}
function tally(){if(S.game=='top')return check();const night=S.phase=='night',c={};S.players.forEach(p=>{if(p.alive&&p.vote!=null&&(!night||p.role=='mafiya'))c[p.vote]=(c[p.vote]||0)+1});
 const top=Object.entries(c).sort((a,b)=>b[1]-a[1]);S.players.forEach(p=>p.vote=null);
 const tied=top.filter(t=>t[1]==top[0]?.[1]);
 if(!top.length||(tied.length>1&&!S.tie)){S.tie=top.length>0;S.log='Ovozlar teng yoki yo’q. Qayta ovoz bering. Yana teng bo’lsa, qur’a tashlanadi.';return}
 S.tie=false;const x=S.players[rnd(tied)[0]];x.alive=false;S.log=x.name+' o’yindan chiqdi.';
 const al=S.players.filter(p=>p.alive),m=al.filter(p=>p.role=='mafiya').length;
 if(S.game=='bunker'&&al.length<=S.cap)S.result='Bunkerga kirdi: '+al.map(p=>p.name).join(', ');
 if(['spy','imp','soz'].includes(S.game)){const who={spy:'Josus',imp:'Impostor',soz:'Boshqa so’zli o’yinchi'}[S.game];if(x.role=='josus')S.result=who+' topildi: '+x.name+'. Qolganlar yutdi!';else if(al.length<=2)S.result=who+' yutdi: '+al.find(p=>p.role=='josus').name}
 if(S.game=='mafia'){if(!m)S.result='Tinch aholi yutdi!';else if(m>=al.length-m)S.result='Mafiya yutdi!';else S.phase=night?'play':'night'}}
function act(i,d){const p=S.players[i];if(!p)return;
 if(d.t=='msg'){
  const tx=String(d.x||'').trim().slice(0,160);
  if(!tx)return;
  const night=S.phase=='night'&&S.game=='mafia';
  if(night&&(!p.alive||p.role!='mafiya'))return;
  S.chat=S.chat||[];
  S.chat.push({n:p.name,x:tx,t:Date.now(),night,dead:!p.alive&&S.phase!='lobby'&&!S.result});
  if(S.chat.length>40)S.chat=S.chat.slice(-40);
  return sync();
 }
 if(S.phase!='lobby'&&!S.result&&p.alive){
  if(d.t=='open'&&S.game=='bunker'&&p.cards[d.i]&&!p.open.includes(d.i))p.open.push(d.i);
  if(d.t=='ans'&&S.game=='top'&&S.q.o.includes(d.v))p.vote=d.v;
  if(d.t=='vote'&&S.game!='top'&&d.to!==i&&S.players[d.to]?.alive&&(S.phase!='night'||p.role=='mafiya'))p.vote=d.to}
 sync()}
function view(i){const me=S.players[i];return{code:S.code,game:S.game,phase:S.phase,story:S.story,log:S.log,result:S.result,me:i,q:S.q&&S.game=='top'?{t:S.q.t,o:S.q.o}:null,cards:me.cards||[],role:me.role,
 players:S.players.map(p=>({name:p.name,alive:p.alive,on:p.on,open:(p.open||[]).map(k=>p.cards[k]),voted:S.phase!='night'&&p.vote!=null,mate:me.role=='mafiya'&&p.role=='mafiya'})),myOpen:me.open||[],myVote:me.vote,chat:(S.chat||[]).filter(m=>!m.night||me.role=='mafiya')}}
function sync(){S.players.forEach((p,i)=>{if(i&&conns[p.key]?.open)conns[p.key].send(view(i))});V=view(0);draw()}
function fail(m){clearTimeout(openTm);peer?.destroy();peer=conn=S=V=null;conns={};home(m)}

function host(game,tries=0){
  if(!name())return;
  if(typeof Peer==='undefined')return fail('Ulanish kutubxonasi (PeerJS) yuklanmadi. Sahifani yangilab ko’ring.');
  clearTimeout(openTm);peer?.destroy();conns={};
  const code=String(1000+Math.random()*9000|0);
  app.innerHTML='<div class="c"><h3>Xona ochilmoqda…</h3><small>Server bilan bog’lanilmoqda. Biroz kuting.</small></div>';
  try{peer=new Peer('davra-uz-'+code,PEER_CFG)}catch(e){return fail('Xona ochib bo’lmadi ('+(e.message||'xato')+'). Qayta urining.')}
  openTm=setTimeout(()=>{if(!S)fail('Server javob bermadi. Internet yoki VPN’ni tekshirib, qayta urining.')},12000);
  peer.on('open',()=>{
    clearTimeout(openTm);
    S={code,game,phase:'lobby',chat:[],players:[{name:myName,key,alive:true,on:true}]};
    sync();
  });
  peer.on('error',e=>{
    if(e?.type==='unavailable-id'&&tries<3){clearTimeout(openTm);peer?.destroy();return host(game,tries+1)}
    if(!S){
      const why=e?.type==='network'?'Tarmoq xatosi':e?.type==='server-error'?'PeerJS serveri vaqtincha band':e?.type==='socket-error'?'Ulanish uzildi':'Internet yoki server bilan bog’lanib bo’lmadi';
      fail('Xona ochilmadi: '+why+'. Qayta urining.');
    }
  });
  peer.on('connection',c=>{let k;c.on('data',d=>{if(d.t=='join'){const n=String(d.name).slice(0,16);let p=S.players.find(p=>p.key===d.key);
   if(!p){if(S.phase!='lobby'||S.players.length>=12)return c.send({err:'Xona to’lgan yoki o’yin boshlangan.'});p={name:n,key:d.key,alive:true};S.players.push(p)}
   k=d.key;p.on=true;conns[k]=c;sync()}else if(k)act(S.players.findIndex(p=>p.key===k),d)});
  c.on('close',()=>{const p=S?.players.find(p=>p.key===k);if(p&&conns[k]===c){p.on=false;sync()}})})}

function join(){
  const code=$('#code').value.trim();
  if(!name())return;
  if(code.length!=4)return notify('4 xonali xona kodini kiriting.');
  if(typeof Peer==='undefined')return fail('Ulanish kutubxonasi (PeerJS) yuklanmadi.');
  clearTimeout(openTm);peer?.destroy();
  app.innerHTML='<div class="c"><h3>Ulanmoqda…</h3><small>Xona kodi: '+esc(code)+'</small></div>';
  try{peer=new Peer(PEER_CFG)}catch(e){return fail('Xonaga ulanib bo’lmadi. Qayta urining.')}
  openTm=setTimeout(()=>{if(!V)fail('Xona javob bermadi. Kod to’g’ri ekanini va internetni tekshiring.')},12000);
  peer.on('open',()=>{
    conn=peer.connect('davra-uz-'+code,{reliable:true});
    conn.on('open',()=>{clearTimeout(openTm);conn.send({t:'join',name:myName,key})});
    conn.on('data',d=>{if(d.err)return fail(d.err);V=d;draw()});
    conn.on('close',()=>fail('Xona bilan aloqa uzildi. Kodni qayta kiriting.'));
  });
  peer.on('error',e=>fail(e?.type==='peer-unavailable'?'Xona topilmadi. Kodni tekshiring.':'Xonaga ulanib bo’lmadi. Qayta urining.'))}

function name(){myName=($('#nm')?.value||myName).trim().slice(0,16);if(!myName){$('#nm')?.focus();return false}store('name',myName);return true}
const send=d=>S?act(0,d):conn.send(d);
const urlJoin=new URLSearchParams(location.search).get('join')||'';

function home(msg=''){
  const joinCode=/^\d{4}$/.test(urlJoin)?urlJoin:'';
  app.innerHTML=`<div class="top-grid">
  <div class="c" id="join-card">${msg?'<div class="err-box"><b>'+esc(msg)+'</b></div>':''}<h3>Do’stlar bilan qo’shilish</h3><small>3–12 do’st, har kimda o’z telefoni</small><input id="nm" maxlength="16" placeholder="Ismingiz" value="${esc(myName)}"><input id="code" inputmode="numeric" maxlength="4" placeholder="4 xonali xona kodi" value="${esc(joinCode)}"><button class="w p" onclick="join()">Xonaga kirish</button></div>
  </div>
  <div class="sec-title">Yolg’iz o’ynash</div>
  <div class="c" style="margin-top:8px"><div class="solo-grid">${Object.entries(SOLO).map(([k,t])=>`<button onclick="solo('${k}')">${t}</button>`).join('')}</div></div>
  <div class="sec-title">Do’stlar bilan o’yinlar</div>
  <div class="games-grid">${Object.entries(GAMES).map(([k,g])=>`<div class="c"><div><h3>${g[0]}</h3><small>${g[1]}</small></div><div class="row-btns"><button class="p" onclick="host('${k}')">Xona ochish</button><button onclick="showRules('${k}')">ℹ️ Qoidalar</button></div></div>`).join('')}</div>`;
}

function sendRoomMsg(){
 const el=$('#rtx');
 const x=(el?el.value:draftMsg).trim();
 if(!x)return;
 draftMsg='';
 if(el)el.value='';
 send({t:'msg',x});
 setTimeout(()=>$('#rtx')?.focus(),10);
}
function draw(){const v=V,me=v.players[v.me],n=v.players.length,lob=v.phase=='lobby';
 let h=`<div class="c"><div class="r"><h3>${GAMES[v.game][0]}</h3><button style="min-height:36px;padding:6px 12px;font-size:13px" onclick="showRules('${v.game}')">ℹ️ Qoidalar</button></div>`+(lob?`<div class="code">${v.code}</div><small style="text-align:center">Do’stlaringizga shu kodni ayting. ${n}/12 kishi</small><div class="row-btns"><button onclick="copyCode('${v.code}')">📋 Nusxalash</button><button onclick="shareRoom('${v.code}','${v.game}')">📤 Chaqirish</button></div>`:`<p>${esc(v.story)}</p><b>${esc(v.result||v.log||(v.phase=='night'?'🌙 Tun. Mafiya tanlaydi.':(v.game=='top'?'🧩 Javob bering.':'☀️ Muhokama va ovoz berish.')))}</b>`)+'</div>';
 if(!lob&&v.game=='top'&&!v.result)h+='<div class="c"><h3>'+esc(v.q.t)+'</h3>'+v.q.o.map((o,i)=>`<button class="w ${v.myVote===o?'p':''}" ${me.alive?'':'disabled'} onclick="send({t:'ans',v:V.q.o[${i}]})">${esc(o)}</button>`).join('')+'</div>';
 if(!lob&&v.game!='top')h+='<div class="c"><h3>Sizning kartalaringiz</h3>'+v.cards.map((c,i)=>v.game=='bunker'?`<button class="w ${v.myOpen.includes(i)?'on':''}" onclick="send({t:'open',i:${i}})">${esc(c[0])}: ${esc(c[1])}</button>`:`<p><b>${esc(c[1])}</b></p>`).join('')+(v.game=='bunker'?'<small>Kartani bossangiz, hammaga ochiladi.</small>':'')+'</div>';
 const can=v.game!='top'&&!lob&&!v.result&&me.alive&&(v.phase!='night'||v.role=='mafiya');
 h+='<div class="c"><h3>O’yinchilar</h3>'+v.players.map((p,i)=>`<div class="r ${p.alive?'':'out'}"><p>${esc(p.name)} ${p.mate?'🔫':''} ${p.voted?'✅':''} ${p.on?'':'(uzilgan)'}<br><small>${p.open.map(c=>esc(c[0])+': '+esc(c[1])).join(', ')}</small></p>${can&&p.alive&&i!=v.me?`<button class="${v.myVote===i?'p':''}" onclick="send({t:'vote',to:${i}})">Ovoz</button>`:''}</div>`).join('')+'</div>';
 if(S)h+=lob?`<button class="w p" ${n<3?'disabled':''} onclick="deal();sync()">${n<3?'Yana '+(3-n)+' kishi kerak':'O’yinni boshlash'}</button>`:v.result?'<button class="w p" onclick="deal();sync()">Yana o’ynash</button>':'<button class="w p" onclick="tally();sync()">'+(v.game=='top'?'Javoblarni tekshirish':'Ovozlarni sanash')+'</button>';
 const canChat=!(v.phase=='night'&&v.game=='mafia'&&v.role!='mafiya');
 const chatTitle=v.phase=='night'&&v.game=='mafia'?'🔫 Mafiya maxfiy chati':'💬 Xona chati';
 const chatRows=(v.chat||[]).map(m=>`<div style="margin:6px 0;padding:7px 10px;border-radius:14px;background:${m.night?'#ff3b3022':'#ffffff12'};border:1px solid ${m.night?'#ff453a66':'#ffffff22'};font-size:14px;overflow-wrap:anywhere"><b>${esc(m.n)}${m.dead?' (chiqqan)':''}${m.night?' 🌙':''}</b>: ${esc(m.x)}</div>`).join('')||'<small>Hali xabar yo’q. Bu yerda muhokama qilishingiz mumkin.</small>';
 h+=`<div class="c"><h3>${chatTitle}</h3><div id="rchat" style="max-height:190px;overflow-y:auto;margin:6px 0">${chatRows}</div>${canChat?`<div class="row-btns"><input id="rtx" maxlength="160" placeholder="Xabar yozing..." style="margin-top:0;flex:1" value="${esc(draftMsg)}" oninput="draftMsg=this.value" onkeydown="if(event.key==='Enter')sendRoomMsg()"><button class="p" style="flex:0 0 auto;padding:10px 16px" onclick="sendRoomMsg()">Yuborish</button></div>`:'<small>🌙 Tunda faqat mafiya o’zaro maslahatlashadi.</small>'}</div>`;
 app.innerHTML=h;
 const rc=$('#rchat');if(rc)rc.scrollTop=rc.scrollHeight;}

function theme(d){document.documentElement.classList.toggle('dark',d);$('#th').textContent=d?'☀️':'🌙';store('dark',d?1:0)}
theme(store('dark')!='0');
$('#th').onclick=()=>theme(!document.documentElement.classList.contains('dark'));
let au,timer,step=0;
function tone(f,d,v,type='sine',end){const o=au.createOscillator(),g=au.createGain(),t=au.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);if(end)o.frequency.exponentialRampToValueAtTime(end,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(au.destination);o.start(t);o.stop(t+d)}
function beat(){const i=step%8,c=[[220,262,330],[175,220,262],[262,330,392],[196,247,294]][(step>>3)%4];
 if(i%4==0)tone(130,.18,.18,'sine',45);if(i%2)tone(6000,.03,.012,'square');
 if([0,3,6].includes(i))tone(c[0]/2,.3,.09,'triangle');if(i==2||i==5)c.forEach(f=>tone(f,.25,.025,'triangle'));
 const m=[2,0,1,2,0,2,1,0][(i+(step>>5)*3)%8];if(i!=4&&i!=7)tone(c[m]*2*((step>>4)%2&&i>4?1.5:1),.22,.04);step++}
$('#mus').onclick=()=>{if(timer){clearInterval(timer);timer=0;au.close();$('#mus').textContent='🔇'}else{au=new(window.AudioContext||window.webkitAudioContext)();step=0;timer=setInterval(beat,250);$('#mus').textContent='🔊'}};
let ask;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e});
$('#ins').onclick=()=>ask?ask.prompt():alert('iPhone: Safari’da “Ulashish” tugmasi → “Bosh ekranga qo’shish”.\nAndroid: brauzer menyusi → “Ilovani o’rnatish”.');
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');

let G;
const SOLO={mem:'🧠 Xotira',pz:'🔢 Raqamlar jumbog’i',math:'⚡ Tez hisob'};
function solo(k){clearInterval(G?.tm);G={k,n:0};
 if(k=='mem'){G.a=mix([...'🍎🍋🍇🍉🍒🥝🍑🍍'].flatMap(x=>[x,x]));G.open=[];G.done=[]}
 if(k=='pz'){G.a=[1,2,3,4,5,6,7,8,0];for(let i=0,last=-1;i<80||G.a.join('')=='123456780';i++){const e=G.a.indexOf(0),j=rnd([...G.a.keys()].filter(j=>near(j,e)&&j!=last));[G.a[e],G.a[j]]=[G.a[j],0];last=e}}
 if(k=='math'){G.left=30;quest();G.tm=setInterval(()=>{G.left--;if(!G.left)clearInterval(G.tm);show()},1000)}
 show()}
const near=(i,j)=>Math.abs(i%3-j%3)+Math.abs((i/3|0)-(j/3|0))==1;
function quest(){const a=2+Math.random()*18|0,b=2+Math.random()*9|0,op=rnd(['+','−','×']);G.q=a+' '+op+' '+b;G.r=op=='+'?a+b:op=='−'?a-b:a*b;G.o=mix([G.r,G.r+1+(Math.random()*4|0),G.r-1-(Math.random()*4|0),G.r+10])}
function tap(i){if(G.k=='mem'){if(G.open.length>1||G.open.includes(i)||G.done.includes(i))return;G.open.push(i);if(G.open.length==2){G.n++;const[x,y]=G.open,g=G;if(G.a[x]==G.a[y]){G.done.push(x,y);G.open=[]}else setTimeout(()=>{g.open=[];if(G==g)show()},700)}}
 if(G.k=='pz'){const e=G.a.indexOf(0);if(!near(i,e)||G.a.join('')=='123456780')return;G.a[e]=G.a[i];G.a[i]=0;G.n++}
 if(G.k=='math'){if(!G.left)return;if(G.o[i]==G.r)G.n++;else G.n=Math.max(0,G.n-1);quest()}
 show()}
function leave(){clearInterval(G?.tm);G=null;home()}
function show(){if(!G)return;const k=G.k;let cells,cols,msg,cls='tile-grid';
 if(k=='mem'){cols=4;cells=G.a.map((x,i)=>G.open.includes(i)||G.done.includes(i)?x:'💧');msg=G.done.length==16?'Barakalla! Urinishlar: '+G.n:'Juftlarini toping. Urinishlar: '+G.n}
 if(k=='pz'){cols=3;cells=G.a.map(x=>x||'');msg=G.a.join('')=='123456780'?'Yechildi! Yurishlar: '+G.n:'1 dan 8 gacha tartiblang. Yurishlar: '+G.n}
 if(k=='math'){cols=2;cls='math-grid';cells=G.o;msg=G.left?'⏱ '+G.left+' soniya, ball: '+G.n:'Vaqt tugadi! Ball: '+G.n}
 app.innerHTML=`<div class="c"><h3>${SOLO[k]}</h3><p>${msg}</p>${k=='math'?'<div class="code">'+G.q+'</div>':''}<div class="grid ${cls}" style="grid-template-columns:repeat(${cols},1fr)">${cells.map((x,i)=>`<button onclick="tap(${i})">${x}</button>`).join('')}</div></div><div class="row-btns"><button class="p" onclick="solo('${k}')">Qaytadan</button><button onclick="leave()">Bosh sahifa</button></div>`}
home();
