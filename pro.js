let P=null;try{P=JSON.parse(localStorage.getItem('prof'))}catch(e){}
const AV=[['🙂',1],['😎',1],['🐱',1],['🦊',3],['🦁',5],['🥷',7],['🐉',10],['🦅',15],['👑',20]];
const lvl=()=>1+Math.floor(Math.sqrt(P.xp/50)),week=()=>Math.floor((Date.now()/864e5+3)/7);
const title=l=>l>=20?'Afsona':l>=10?'Usta':l>=5?'Tajribali':'Yangi o’yinchi';
const ring=()=>P.medal?'r'+P.medal:lvl()>=10?'rg':lvl()>=5?'r1':'';
function save(){if(P.wg!=week()){P.wg=week();P.wxp=0}store('prof',JSON.stringify(P));if(DB)fetch(DB+'/players/'+P.id+'.json',{method:'PUT',body:JSON.stringify(P)}).catch(()=>{})}
function toast(t){const d=document.createElement('div');d.className='toast c';d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),3500)}
function award(g,n){const o=lvl();save();P.xp+=n;P.wxp+=n;P.games++;P.by[g]=(P.by[g]||0)+n;save();const l=lvl(),r=AV.filter(a=>a[1]>o&&a[1]<=l).map(a=>a[0]).join('');toast(l>o?'🎉 '+l+'-level!'+(r?' Yangi qahramon: '+r:''):'+'+n+' XP')}
function register(){const l=P?lvl():1;app.innerHTML=`<div class="c"><h3>${P?'Profilni o’zgartirish':'Profil oching'}</h3><input id="pn" maxlength="12" placeholder="Ismingiz" value="${P?esc(P.name):''}"><p>Qahramon tanlang</p><div class="grid" style="grid-template-columns:repeat(3,1fr)">${AV.map(([a,n])=>`<button ${n>l?'disabled':''} class="${P?.av==a?'on':''}" onclick="pick(this,'${a}')">${n>l?'🔒 '+n:a}</button>`).join('')}</div><button class="w p" onclick="create()">Saqlash</button></div>`;chosen=P?.av||'🙂'}
let chosen;
function pick(b,a){chosen=a;document.querySelectorAll('.grid button').forEach(x=>x.classList.remove('on'));b.classList.add('on')}
function create(){const n=$('#pn').value.trim();if(!n)return $('#pn').focus();P=P||{id:'u'+Math.random().toString(36).slice(2),xp:0,wxp:0,games:0,sec:0,by:{}};P.name=n;P.av=chosen;save();home()}
const home0=home;
home=function(m){if(!P)return register();myName=P.av+' '+P.name;home0(m);const n=$('#nm');n.value=myName;n.hidden=true;const l=lvl(),a=50*(l-1)**2,b=50*l*l;
 app.insertAdjacentHTML('afterbegin',`<div class="c"><div class="r"><span class="av ${ring()}">${P.av}</span><div style="flex:1"><h3>${esc(P.name)}</h3><small>${l}-level, ${title(l)}. ${P.xp} XP</small><progress max="${b-a}" value="${P.xp-a}"></progress></div></div><button class="w" onclick="register()">Profil va qahramonlar</button><button class="w p" onclick="board('xp')">🏆 Reyting</button></div>`)};
async function board(tab,g='bunker'){const names={...Object.fromEntries(Object.entries(GAMES).map(([k,v])=>[k,v[0]])),...SOLO};
 app.innerHTML='<div class="c">Yuklanmoqda…</div>';save();let all=[P],note='Umumiy reyting hali ulanmagan. Hozir faqat sizning natijangiz.';
 if(DB)try{const r=await fetch(DB+'/players.json');if(!r.ok)throw 0;all=Object.values(await r.json()||{});note=''}catch(e){note='Reytingni yuklab bo’lmadi.'}
 const val=p=>+(tab=='wxp'?(p.wg==week()?p.wxp:0):tab=='by'?p.by?.[g]:p[tab])||0;
 const list=all.filter(p=>val(p)>0).sort((a,b)=>val(b)-val(a)),my=list.findIndex(p=>p.id==P.id);
 if(DB&&!note&&tab=='xp'){P.medal=my>=0&&my<3?my+1:0;save()}
 app.innerHTML=`<div class="c"><h3>🏆 Reyting</h3><div class="grid" style="grid-template-columns:1fr 1fr">${[['xp','Umumiy'],['wxp','Haftalik'],['by','O’yinlar'],['sec','Soatlar']].map(([k,t])=>`<button class="${k==tab?'p':''}" onclick="board('${k}')">${t}</button>`).join('')}</div>${tab=='by'?`<select class="w" onchange="board('by',this.value)">${Object.entries(names).map(([k,t])=>`<option value="${k}" ${k==g?'selected':''}>${t}</option>`).join('')}</select>`:''}<small>${note} Umumiy reytingda 1–3-o’ringa oltin, kumush, bronza ramka beriladi.</small>${list.slice(0,30).map((p,i)=>`<div class="r"><p>${['🥇','🥈','🥉'][i]||i+1+'.'} ${esc(p.av)} ${esc(p.name)}</p><b>${tab=='sec'?(val(p)/3600).toFixed(1)+' soat':val(p)+' XP'}</b></div>`).join('')||'<p>Hali natija yo’q. O’yin o’ynang.</p>'}</div><button class="w" onclick="home()">Bosh sahifa</button>`}
let paid=false,T=0;
const draw0=draw;
draw=function(){draw0();const v=V;if(!v.result){paid=false;if(v.phase=='lobby')return;return}if(paid)return;paid=true;const me=v.players[v.me],g=v.game;
 const won=g=='bunker'||g=='top'?me.alive:g=='mafia'?v.result.startsWith('Mafiya')==(v.role=='mafiya'):v.result.includes('Qolganlar')!=(v.role=='josus');
 award(g,won?50:20)};
const show0=show;
show=function(){show0();if(!G||G.paid)return;const k=G.k,end=k=='mem'?G.done.length==16:k=='pz'?G.a.join('')=='123456780':!G.left;if(end){G.paid=true;const n=k=='math'?Math.min(30,G.n*3):20;if(n)award(k,n)}};
setInterval(()=>{if(P&&(V||G)&&!document.hidden){P.sec+=30;save()}},30000);
const TR=[[[220,262,330],[175,220,262],[262,330,392],[196,247,294],'triangle',[2,0,1,2,0,2,1,0]],[[294,349,440],[233,294,349],[262,330,392],[220,277,330],'sine',[0,1,2,1,2,1,0,2]],[[165,196,247],[131,165,196],[147,185,220],[123,156,185],'sawtooth',[0,0,2,1,0,2,2,1]],[[262,330,392],[220,262,330],[175,220,262],[196,247,294],'square',[0,2,1,2,0,1,2,2]]];
beat=function(){const t=TR[(step>>6)%4],i=step%8,c=t[(step>>3)%4],k=(step>>6)%4;
 if(i%(k==1?8:4)==0)tone(130,.18,.16,'sine',45);if(k!=1&&i%2)tone(6000,.03,.01,'square');
 if(i==0||i==3||(k==2&&i==6))tone(c[0]/2,.35,.08,'triangle');
 if(i!=7&&(k!=1||i%2==0))tone(c[t[5][i]]*2,k==1?.7:.22,t[4]=='sine'?.06:t[4]=='triangle'?.04:.014,t[4]);step++};
home();
