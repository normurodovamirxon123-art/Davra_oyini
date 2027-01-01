let P=null;try{P=JSON.parse(localStorage.getItem('prof'))}catch(e){}

// 6 ta jiddiy qahramon rasmi: [id, nomi, rasm manzili, ochilish leveli]
const AV=[
  ['img:ritsar','Ritsar','avatars/ritsar.jpg',1],
  ['img:josus','Josus','avatars/josus.jpg',1],
  ['img:bori','Qora Bo’ri','avatars/bori.jpg',3],
  ['img:burgut','Burgut','avatars/burgut.jpg',5],
  ['img:sher','Sher Shoh','avatars/sher.jpg',10],
  ['img:ajdaho','Ajdaho','avatars/ajdaho.jpg',15]
];
const AV_MAP=Object.fromEntries(AV.map(x=>[x[0],x]));

// 6 ta tanlanadigan ramka: [nomi, ochilish leveli, css klassi]
const FRAMES=[
  ['Oddiy',1,'fr0'],
  ['Tilla',3,'fr1'],
  ['Olov',5,'fr2'],
  ['Muz',8,'fr3'],
  ['Shoh',12,'fr4'],
  ['Afsona',20,'fr5']
];

const avImg=(a,small=false)=>{
  const meta=AV_MAP[a];
  if(meta)return `<img src="${meta[2]}" alt="${esc(meta[1])}" loading="lazy">`;
  return esc(a||'🙂');
};
const avName=a=>AV_MAP[a]?AV_MAP[a][1]:(a||'');
const frCls=(p)=>p?.medal?'r'+p.medal:(FRAMES[p?.fr|0]?.[2]||'fr0');
const lvl=()=>1+Math.floor(Math.sqrt((P?.xp||0)/50)),week=()=>Math.floor((Date.now()/864e5+3)/7);
const title=l=>l>=20?'Afsona':l>=10?'Usta':l>=5?'Tajribali':'Yangi o’yinchi';

function save(){if(!P)return;if(P.wg!=week()){P.wg=week();P.wxp=0}store('prof',JSON.stringify(P));if(DB)fetch(DB+'/players/'+P.id+'.json',{method:'PUT',body:JSON.stringify(P)}).catch(()=>{})}
function toast(t){const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),3200)}
function award(g,n){if(!P)return;const o=lvl();save();P.xp=(P.xp||0)+n;P.wxp=(P.wxp||0)+n;P.games=(P.games||0)+1;P.by=P.by||{};P.by[g]=(P.by[g]||0)+n;save();const l=lvl(),r=AV.filter(a=>a[3]>o&&a[3]<=l).map(a=>a[1]).join(', ');const rf=FRAMES.filter(f=>f[1]>o&&f[1]<=l).map(f=>f[0]).join(', ');let m=l>o?'🎉 '+l+'-level!':'+'+n+' XP';if(r)m+=' Yangi qahramon: '+r;if(rf)m+=' Yangi ramka: '+rf;toast(m)}

let chosen,chosenFr=0;
function updatePreview(){
  const pv=$('#prev-av');
  if(!pv)return;
  pv.className='av '+(FRAMES[chosenFr]?.[2]||'fr0');
  pv.innerHTML=avImg(chosen);
  const pn=$('#prev-name');if(pn)pn.textContent=($('#pn')?.value.trim()||'Ismingiz');
  const pt=$('#prev-meta');if(pt)pt.textContent=`${avName(chosen)||'Qahramon'} · ${FRAMES[chosenFr]?.[0]||'Oddiy'} ramka`;
}
function register(){
  const l=P?lvl():1;
  chosen=P?.av||'img:ritsar';
  chosenFr=(P?.fr|0)<FRAMES.length&&(FRAMES[P?.fr|0]?.[1]||1)<=l?(P?.fr|0):0;
  app.innerHTML=`<div class="c">
    <h3>${P?'Profilni o’zgartirish':'Profil oching'}</h3>
    <div class="prof-prev">
      <span id="prev-av" class="av ${FRAMES[chosenFr][2]}">${avImg(chosen)}</span>
      <div style="min-width:0"><h3 id="prev-name" style="margin:0">${P?esc(P.name):'Ismingiz'}</h3><small id="prev-meta">${esc(avName(chosen))} · ${FRAMES[chosenFr][0]} ramka</small></div>
    </div>
    <input id="pn" maxlength="12" placeholder="Ismingiz" value="${P?esc(P.name):''}" oninput="updatePreview()">
    <p style="margin:14px 0 2px"><b>Qahramon tanlang</b></p>
    <small>Qulflangan qahramonlar ko’rsatilgan levelga yetganda ochiladi.</small>
    <div class="grid av-grid">
      ${AV.map(([id,name,src,req])=>{
        const lock=req>l;
        return `<button type="button" class="av-card ${lock?'locked':''} ${chosen==id?'on':''}" ${lock?'disabled':''} onclick="pick(this,'${id}')"><img src="${src}" alt="${name}">${lock?`<span class="av-lock">🔒 ${req}-lvl</span>`:''}<span class="av-name">${name}</span></button>`;
      }).join('')}
    </div>
    <p style="margin:14px 0 2px"><b>Ramka tanlang</b></p>
    <small>Ramkalar ham level oshgan sari ochiladi va chat/reytingda ko’rinadi.</small>
    <div class="grid fr-grid">
      ${FRAMES.map(([name,req,cls],i)=>{
        const lock=req>l;
        return `<button type="button" class="fr-btn ${chosenFr==i?'on':''}" ${lock?'disabled':''} onclick="pickFr(this,${i})"><span class="fr-demo ${cls}"></span><span>${lock?'🔒 '+req+'-lvl':name}</span></button>`;
      }).join('')}
    </div>
    <div class="row-btns" style="margin-top:16px">${P?'<button type="button" onclick="home()">Orqaga</button>':''}<button type="button" class="p" onclick="create()">Saqlash</button></div>
  </div>`;
}
function pick(b,id){chosen=id;document.querySelectorAll('.av-card').forEach(x=>x.classList.remove('on'));b.classList.add('on');updatePreview()}
function pickFr(b,i){chosenFr=i;document.querySelectorAll('.fr-btn').forEach(x=>x.classList.remove('on'));b.classList.add('on');updatePreview()}
function create(){const n=$('#pn').value.trim();if(!n)return $('#pn').focus();P=P||{id:'u'+Math.random().toString(36).slice(2),xp:0,wxp:0,games:0,sec:0,by:{}};P.name=n;P.av=chosen||'img:ritsar';P.fr=chosenFr||0;save();home()}

const home0=home;
home=function(m){
  if(!P)return register();
  myName=P.name;
  home0(m);
  const n=$('#nm');if(n){n.value=myName;n.hidden=true}
  const l=lvl(),a=50*(l-1)**2,b=50*l*l;
  const card=`<div class="c" id="prof-card"><div class="r"><span class="av ${frCls(P)}">${avImg(P.av)}</span><div style="flex:1;min-width:0"><h3>${esc(P.name)}</h3><small>${l}-level, ${title(l)} · ${P.xp} XP</small><progress max="${b-a}" value="${P.xp-a}"></progress></div></div><div class="profile-actions"><button onclick="register()">Profil va ramka</button><button class="p" onclick="board('xp')">🏆 Reyting</button></div></div>`;
  const top=app.querySelector('.top-grid');
  if(top)top.insertAdjacentHTML('afterbegin',card);
  else app.insertAdjacentHTML('afterbegin',card);
};

async function board(tab,g='bunker'){
  const names={...Object.fromEntries(Object.entries(GAMES).map(([k,v])=>[k,v[0]])),...SOLO};
  app.innerHTML='<div class="c">Yuklanmoqda…</div>';save();
  let all=[P],note='Umumiy reyting hali ulanmagan. Hozir faqat sizning natijangiz.';
  if(DB)try{const r=await fetch(DB+'/players.json');if(!r.ok)throw 0;all=Object.values(await r.json()||{});note=''}catch(e){note='Reytingni yuklab bo’lmadi.'}
  const val=p=>+(tab=='wxp'?(p.wg==week()?p.wxp:0):tab=='by'?p.by?.[g]:p[tab])||0;
  const list=all.filter(p=>val(p)>0).sort((a,b)=>val(b)-val(a)),my=list.findIndex(p=>p.id==P.id);
  if(DB&&!note&&tab=='xp'){P.medal=my>=0&&my<3?my+1:0;save()}
  app.innerHTML=`<div class="c"><h3>🏆 Reyting</h3><div class="tabs">${[['xp','Umumiy'],['wxp','Haftalik'],['by','O’yinlar'],['sec','Soatlar']].map(([k,t])=>`<button class="${k==tab?'p':''}" onclick="board('${k}')">${t}</button>`).join('')}</div>${tab=='by'?`<select onchange="board('by',this.value)">${Object.entries(names).map(([k,t])=>`<option value="${k}" ${k==g?'selected':''}>${t}</option>`).join('')}</select>`:''}<small style="margin:6px 0 10px">${note?note+' ':''}Umumiy reytingda 1–3-o’ringa oltin, kumush, bronza medal ramkasi beriladi.</small>${list.slice(0,30).map((p,i)=>`<div class="r" style="padding:7px 0;border-bottom:1px solid #ffffff18"><p style="margin:0;display:flex;align-items:center;gap:6px"><span>${['🥇','🥈','🥉'][i]||i+1+'.'}</span><span class="av-sm ${frCls(p)}">${avImg(p.av,true)}</span><span>${esc(p.name)}</span></p><b>${tab=='sec'?(val(p)/3600).toFixed(1)+' soat':val(p)+' XP'}</b></div>`).join('')||'<p>Hali natija yo’q. O’yin o’ynang.</p>'}</div><button class="w" onclick="home()">Bosh sahifa</button>`
}

let paid=false;
const draw0=draw;
draw=function(){draw0();const v=V;if(!v)return;if(!v.result){paid=false;return}if(paid)return;paid=true;const me=v.players[v.me],g=v.game;
 const won=g=='bunker'||g=='top'?me.alive:g=='mafia'?v.result.startsWith('Mafiya')==(v.role=='mafiya'):v.result.includes('Qolganlar')!=(v.role=='josus');
 award(g,won?50:20)};
const show0=show;
show=function(){show0();if(!G||G.paid)return;const k=G.k,end=k=='mem'?G.done.length==16:k=='pz'?G.a.join('')=='123456780':!G.left;if(end){G.paid=true;const n=k=='math'?Math.min(30,G.n*3):20;if(n)award(k,n)}};
setInterval(()=>{if(P&&(V||G)&&!document.hidden){P.sec=(P.sec||0)+30;save()}},30000);
const TR=[[[220,262,330],[175,220,262],[262,330,392],[196,247,294],'triangle',[2,0,1,2,0,2,1,0]],[[294,349,440],[233,294,349],[262,330,392],[220,277,330],'sine',[0,1,2,1,2,1,0,2]],[[165,196,247],[131,165,196],[147,185,220],[123,156,185],'sawtooth',[0,0,2,1,0,2,2,1]],[[262,330,392],[220,262,330],[175,220,262],[196,247,294],'square',[0,2,1,2,0,1,2,2]]];
beat=function(){const t=TR[(step>>6)%4],i=step%8,c=t[(step>>3)%4],k=(step>>6)%4;
 if(i%(k==1?8:4)==0)tone(130,.18,.16,'sine',45);if(k!=1&&i%2)tone(6000,.03,.01,'square');
 if(i==0||i==3||(k==2&&i==6))tone(c[0]/2,.35,.08,'triangle');
 if(i!=7&&(k!=1||i%2==0))tone(c[t[5][i]]*2,k==1?.7:.22,t[4]=='sine'?.06:t[4]=='triangle'?.04:.014,t[4]);step++};
home();
