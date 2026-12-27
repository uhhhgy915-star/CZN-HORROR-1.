/* ภาพประจำสถานที่ (ชื่อ p ของฉาก) — ถ้าไม่มีให้ใช้ภาพตามประเภทพื้นหลังเดิม */
const PLACE_IMG={
 "คาเฟ่": "loc-01.webp",
 "ชมรมชีววิทยา · ตู้เก็บของ": "loc-02.webp",
 "ชายหาด": "loc-03.webp",
 "ตลาดกลางคืน": "loc-04.webp",
 "ตลาดริมถนน": "loc-05.webp",
 "ทางกลับบ้าน": "loc-06.webp",
 "ทางเดินเลียบคลอง": "loc-07.webp",
 "ปั๊มน้ำมันหน้าซอย": "loc-08.webp",
 "ร้านกาแฟหน้าโรงเรียน": "loc-09.webp",
 "วัดริมคลอง": "loc-12.webp",
 "สถานีตำรวจ": "loc-13.webp",
 "สนามบิน": "loc-14.webp",
 "สวนสนุก": "loc-15.webp",
};
const ENIA_FB=['fb-enia-smile.jpg','fb-enia-blazer.webp'];
function bgImg(s){
  if(!s) return null;
  if(s.img) return s.img;
  let base=null;
  if(s.p==='บ้านของเอเนีย'||s.p==='หน้าบ้านของเอเนีย'||s.p==='ห้องนอนของเอเนีย') base='bg-home-aenia.webp';
  else if(PLACE_IMG[s.p]) base=PLACE_IMG[s.p];
  else base=BGIMG[s.bg]||null;
  if(s.fb==='enia' && (!base || Object.values(BGIMG).includes(base))) return ENIA_FB[Math.floor(Math.random()*ENIA_FB.length)];
  if(s.fb==='sung' && !base) return 'fb-sung.webp';
  return base;
}
/* UI — ภาพพื้นหลัง, ภาพตัวละคร, การเลือกตัวละคร, ปุ่มล้างข้อมูลทั้งหมด */
const BGIMG={
  school:'cg-assembly.webp',
  hall:'bg-canteen.webp',
  ghost:'bg-ghost.webp',
  home:'bg-home-sung.webp',
  room:'bg-home-sung.webp',
  mansion:'bg-mansion.webp',
  old:'bg-old.webp'
};
const PORT={'ซุง':'char-sung-normal.webp','เอเนีย':'char-aenia.webp','แม่':'char-mom-normal.webp','หัวหน้าหน้ากาก':'char-boss.webp'};
const MOM_CREEPY=['A8','A9','A10','A11','A12'];

/* ---------- portrait element ---------- */
const portraitBox=$('#portrait');
portraitBox.style.cssText='position:absolute;left:0;right:0;top:4%;bottom:38%;z-index:1;pointer-events:none;display:none;justify-content:center';
portraitBox.querySelector('.sil').style.display='none';
portraitBox.querySelector('.nm').style.display='none';
const pImg=document.createElement('img');
pImg.id='pImg';
pImg.alt='';
pImg.style.cssText='height:100%;max-width:100%;object-fit:contain;object-position:bottom;transition:opacity .3s,filter .3s';
portraitBox.appendChild(pImg);

function portraitFor(line){
  if(!line)return;
  const sp=line[0];
  if(!sp){portraitBox.style.display='none';return}      /* บรรยาย: ซ่อนภาพ ไม่ให้ค้างจากฉากก่อน */
  let f=PORT[sp];
  if(sp==='แม่'&&st&&MOM_CREEPY.includes(st.currentScene))f='char-mom-creepy.webp';
  if(!f){portraitBox.style.display='none';return}
  pImg.src=f;
  pImg.style.opacity='1';
  portraitBox.style.display='flex';
}

/* ปิดภาพตัวละครตัดซ้อนในฉาก (รอภาพเต็มจอ) */
portraitFor=function(){portraitBox.style.display='none'};

/* ---------- background image per location ---------- */
const _goUI=go;
go=function(id){
  portraitBox.style.display='none';
  _goUI(id);
  const s=SCN[id];
  const b=$('#bg');
  const img=s&&bgImg(s);
  b.style.backgroundImage=img?'url('+img+')':'';
  b.style.backgroundSize='cover';
  b.style.backgroundPosition='center';
  if(!s||!(s.L&&s.L.length))portraitBox.style.display='none';
};

/* update portrait when each line starts */
const _nextLineUI=nextLine;
nextLine=function(){_nextLineUI();if(qi>0)portraitFor(queue[qi-1])};

/* ---------- character select ---------- */
const _openSlotsUI=openSlots;
openSlots=function(m,fromPlay){_openSlotsUI(m,fromPlay);buildChars(m)};
function buildChars(m){
  const box=$('#charSel');
  if(m!=='new'){box.style.display='none';return}
  box.style.display='flex';
  box.innerHTML=
   '<div class="card char-card" id="cSung" style="flex-direction:row;align-items:center;gap:12px;cursor:pointer;border-color:var(--red)">'+
     '<img src="char-sung-normal.webp" alt="ซุง" style="width:84px;height:112px;object-fit:cover;border-radius:4px;border:1px solid #333;flex:none">'+
     '<div style="flex:1"><h4>ซุง</h4><div class="meta">นักเรียนมัธยมปลาย · เรียนเก่ง<br>ชอบทำตัวลึกลับ · เล่นได้</div></div>'+
     '<span class="tag" style="border-color:var(--red);color:var(--red)">เลือกแล้ว</span>'+
   '</div>'+
   '<div class="card char-card lock" id="cAenia" style="flex-direction:row;align-items:center;gap:12px;cursor:pointer">'+
     '<img src="char-aenia.webp" alt="เอเนีย" style="width:84px;height:112px;object-fit:cover;border-radius:4px;border:1px solid #333;flex:none;filter:grayscale(.85) brightness(.6)">'+
     '<div style="flex:1"><h4>เอเนีย</h4><div class="meta">เก่งชีววิทยา · ENIA PART<br>ความลับของเอเนียเอง</div></div>'+
     '<span class="tag">เลือก</span>'+
   '</div>'+
   '<p style="color:var(--mute);font-size:12px;margin:0;text-align:center">เลือกช่องบันทึกด้านล่างเพื่อเริ่มเกม</p>';
  window.pickedChar='Sung';
  $('#cSung').onclick=()=>{window.pickedChar='Sung';$('#cSung').style.borderColor='var(--red)';$('#cAenia').style.borderColor='';$('#cSung .tag').textContent='เลือกแล้ว';$('#cAenia .tag').textContent='เลือก'};
  $('#cAenia').onclick=()=>{window.pickedChar='Enia';$('#cAenia').classList.remove('lock');$('#cAenia').style.borderColor='var(--red)';$('#cSung').style.borderColor='';$('#cAenia .tag').textContent='เลือกแล้ว';$('#cSung .tag').textContent='เลือก'};
}

/* ---------- thumbnails in save slots ---------- */
const _renderSlotsUI=renderSlots;
renderSlots=async function(){
  await _renderSlotsUI();
  const all=await dbAll();
  document.querySelectorAll('#slotList .card').forEach((c,i)=>{
    const d=all[i];if(!d)return;
    const s=SCN[d.currentScene]||{};
    const img=bgImg(s);
    const t=c.querySelector('.thumb');
    if(t&&img){t.style.backgroundImage='url('+img+')';t.style.backgroundSize='cover';t.style.backgroundPosition='center'}
  });
};

/* ---------- ตัวเลือก: ยกกล่องข้อความขึ้นให้พ้นปุ่ม + พับเก็บได้ ---------- */
function liftBox(px){$('#box').style.bottom='';$('#choices').style.bottom=px?$('#box').offsetHeight+'px':''}
$('#box').style.height='32%';
$('#box').style.minHeight='190px';
portraitBox.style.bottom='34%';
portraitBox.style.left='12%';
portraitBox.style.right='12%';
pImg.style.maxWidth='100%';
const _showChoicesUI2=showChoices;
showChoices=function(list){
  _showChoicesUI2(list);
  const box=$('#choices');
  box.dataset.hid='';
  const tg=document.createElement('button');
  tg.className='btn sm';tg.id='chToggle';tg.textContent='ซ่อนตัวเลือก';
  tg.style.alignSelf='flex-end';
  tg.onclick=(e)=>{
    e.stopPropagation();
    const hide=!box.dataset.hid;
    box.dataset.hid=hide?'1':'';
    [...box.children].forEach(el=>{if(el!==tg)el.style.display=hide?'none':''});
    tg.textContent=hide?'แสดงตัวเลือก':'ซ่อนตัวเลือก';
    box.style.background=hide?'transparent':'';
    liftBox(hide?tg.offsetHeight+16:box.offsetHeight);
  };
  box.insertBefore(tg,box.firstChild);
  requestAnimationFrame(()=>liftBox(box.offsetHeight));
};
/* สไตล์ตัวเลือกใหม่: หัวข้อ + ปุ่มมีแถบสีแดง ไม่มีปุ่มซ่อน */
const _showChoicesUI3=showChoices;
showChoices=function(list){
  _showChoicesUI3(list);
  const box=$('#choices');
  const old=$('#chToggle');if(old)old.remove();
  box.style.background='linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.94) 16%)';
  box.style.gap='8px';
  const head=document.createElement('div');
  head.textContent='เลือกคำตอบ';
  head.style.cssText='font-size:12px;letter-spacing:.35em;color:var(--gold);text-align:center;margin-bottom:2px';
  box.insertBefore(head,box.firstChild);
  box.querySelectorAll('.btn').forEach(b=>{
    b.style.textAlign='left';
    b.style.padding='13px 16px 13px 18px';
    b.style.fontSize='15px';
    b.style.lineHeight='1.5';
    b.style.borderLeft='3px solid var(--red)';
    b.style.background='linear-gradient(90deg,rgba(90,10,23,.55),rgba(12,12,16,.92))';
  });
};
/* ---------- ฉากแบบรูปเดียว (CG): ไม่มีตัวละครซ้อนทับ ---------- */
const SCENE_CG={s_start:'scene-classroom.webp',s_aenia:'scene-biology.webp',s_snk:'scene-snooker.webp',A1:'scene-bedroom-night.webp',A11:'scene-bathroom-door.webp',s_cry:'scene-stairs-cry.webp',B2:'scene-street-morning.webp',A8:'scene-living-room.webp',B4:'scene-corridor-walk.webp',B6:'scene-corridor-run.webp',s_fight:'scene-snooker-fight.webp',A2:'cg-assembly.webp',s_mom:'cg-phone-call.webp',s_ghost:'cg-friends.webp',s_home:'scene-home-dinner.webp',s_knock:'scene-knock-door.webp',s_plate:'scene-plate-ghost.webp',A4:'scene-canteen-aenia.webp',A10:'scene-mom-sofa.webp',A7:'scene-house-empty.webp'};
/* ฉากทะเลาะกับช้อน (ตัวเลือกที่ 3 ในร้านสนุ๊กเกอร์) */
SCN.s_fight={t:"16:50",p:"ร้านสนุ๊กเกอร์",bg:"snk",L:[["ซุง","มึงจะเอาอะไรนักหนาวะ"],["ช้อน","ก็มึงพูดจาแบบนั้นก่อนนี่หว่า!"],["","ไมค์รีบเข้ามาดึงแขนไว้ ทั้งสองยืนจ้องกันข้างโต๊ะสนุ๊กท่ามกลางเสียงลูกบิลเลียดกระทบกัน"],["ไมค์","พอเหอะ เดี๋ยวก็ได้โดนไล่ออกจากร้านกันหมด"]],n:"s_mom"};
if(SCN.s_snk&&SCN.s_snk.c&&SCN.s_snk.c[2])SCN.s_snk.c[2].n='s_fight';

const _portraitCG=portraitFor;
portraitFor=function(line){
  if(st&&(SCENE_CG[st.currentScene]||!BGIMG[(SCN[st.currentScene]||{}).bg])){portraitBox.style.display='none';return}
  _portraitCG(line);
};
const _goCG=go;
go=function(id){
  _goCG(id);
  const sc=SCN[id]||{};
  const cg=SCENE_CG[id]||null;
  if(cg){
    const b=$('#bg');
    b.style.backgroundImage='url('+cg+')';
    b.style.backgroundSize='cover';
    b.style.backgroundPosition='center';
    portraitBox.style.display='none';
  }
};

/* ---------- ตัวเลือกเล็กลง + พับเก็บได้ ---------- */
const _showChoicesSmall=showChoices;
showChoices=function(list){
  _showChoicesSmall(list);
  const box=$('#choices');
  box.dataset.fold='';
  box.style.padding='8px 14px calc(8px + env(safe-area-inset-bottom,0px))';
  box.style.maxHeight='46%';
  box.style.overflowY='auto';
  box.querySelectorAll('.btn').forEach(b=>{b.style.padding='9px 12px';b.style.fontSize='14px';b.style.lineHeight='1.4'});
  const bar=box.firstElementChild;
  bar.innerHTML='';
  bar.style.cssText='display:flex;justify-content:space-between;align-items:center;font-size:12px;letter-spacing:.25em;color:var(--gold);margin-bottom:4px';
  const title=document.createElement('span');
  title.textContent='เลือกคำตอบ';
  const fb=document.createElement('button');
  fb.className='btn sm';fb.id='chFold';fb.textContent='พับ';
  fb.style.cssText='letter-spacing:0;padding:4px 10px;font-size:12px';
  fb.onclick=(e)=>{
    e.stopPropagation();
    const folded=!box.dataset.fold;
    box.dataset.fold=folded?'1':'';
    [...box.children].forEach(el=>{if(el!==bar)el.style.display=folded?'none':''});
    box.style.background=folded?'transparent':'linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.94) 16%)';
    box.style.padding=folded?'4px 14px':'8px 14px calc(8px + env(safe-area-inset-bottom,0px))';
    fb.textContent=folded?'กาง':'พับ';
    liftBox(1);
  };
  bar.appendChild(title);
  bar.appendChild(fb);
};
/* ---------- ย้ายปุ่ม เล่นต่อ ไปไว้ในแต่ละช่อง ---------- */
const _renderSlotsCont=renderSlots;
renderSlots=async function(){
  await _renderSlotsCont();
  document.querySelectorAll('#slotList button[data-a="load"]').forEach(b=>{b.textContent='CONTINUE';b.classList.add('pri')});
};
document.querySelectorAll('#menu .menu-btns button').forEach(b=>{if(b.getAttribute('onclick')==='cont()')b.style.display='none'});

/* ---------- จบแบบ TO BE CONTINUED: ตอนจบของภาค 1 และ 100% ตามกิจกรรม ---------- */
['BX_END','AH_END','D_END'].forEach(k=>{if(SCN[k])SCN[k].tbc=true});
const _goTBC=go;
go=function(id){
  _goTBC(id);
  const s=SCN[id];
  const soon=$('#soon');
  if(s&&s.coming&&soon){
    soon.querySelector('h3').textContent=s.tbc?'TO BE CONTINUED':'COMING SOON';
    soon.querySelector('p').textContent=s.tbc?'จบภาค 1 ของซุง ติดตามตอนต่อไป':'เนื้อหาส่วนนี้ยังไม่เปิดให้เล่น';
  }
};

/* ---------- ตอนที่ปลดแล้ว: ติดตามเส้นทางที่จบ (บันทึกแยกจากช่องเซฟ) ---------- */
const ROUTE_END={AH_END:'A',BX_END:'B',C_end:'C',D_END:'D'};
const ROUTE_NAME={A:'เส้นทาง A · แม่จากไป',B:'เส้นทาง B · คฤหาสน์',C:'เส้นทาง C · บ้านพักครูเก่า',D:'เส้นทาง D · ชีวิตใหม่ในประเทศไทย'};
let ROUTES={A:false,B:false,C:false,D:false};
dbGet(0).then(r=>{if(r&&r.routes)ROUTES=r.routes}).catch(()=>{});
async function markRoute(k){if(ROUTES[k])return;ROUTES[k]=true;await dbPut({slotId:0,routes:ROUTES})}
const _goRoutes=go;
go=function(id){_goRoutes(id);const k=ROUTE_END[id];if(k)markRoute(k)};

const epSec=document.createElement('section');
epSec.id='episodes';epSec.className='scr';
epSec.innerHTML='<div class="page" style="flex:1"><div class="page-hd"><h2>ตอนที่ปลดแล้ว</h2><button class="btn sm" onclick="show_(\'menu\')">กลับ</button></div><div id="epList" style="display:flex;flex-direction:column;gap:12px"></div></div>';
$('#app').appendChild(epSec);
const _showUI=show_;
show_=function(id){['menu','play','slots','settings','credits','episodes'].forEach(x=>$('#'+x).classList.toggle('on',x===id))};

function openEpisodes(){
  const list=$('#epList');
  const done=Object.values(ROUTES).filter(Boolean).length;
  let html='<div class="meta" style="color:var(--gold)">จบแล้ว '+done+'/4 เส้นทาง</div>';
  ['A','B','C','D'].forEach(k=>{
    html+='<div class="card"><div class="row"><h4>'+ROUTE_NAME[k]+'</h4><span class="tag" style="'+(ROUTES[k]?'border-color:var(--gold);color:var(--gold)':'')+'">'+(ROUTES[k]?'จบแล้ว':'ยังไม่จบ')+'</span></div><div class="meta">'+(ROUTES[k]?'ปลดตอนจบของเส้นทางนี้แล้ว':'เล่นให้ถึงตอนจบเพื่อปลดล็อก')+'</div></div>';
  });
  html+='<div class="card" style="opacity:.5"><div class="row"><h4>ฉากลับ</h4><span class="tag">เร็ว ๆ นี้</span></div><div class="meta">ยังไม่เปิดให้เล่นในตอนนี้</div></div>';
  list.innerHTML=html;
  show_('episodes');
}
const menuBtns=$('#menu .menu-btns');
const epBtn=document.createElement('button');
epBtn.className='btn';epBtn.textContent='ตอนที่ปลดแล้ว';epBtn.onclick=openEpisodes;
menuBtns.insertBefore(epBtn,menuBtns.children[3]||null);

/* ---------- เล่นซ้ำจากจุดแยกเส้นทาง (จุดตัดสินใจ) ---------- */
const _showCP=showChoices;
showChoices=function(list){
  if(st){
    const cp={scene:st.currentScene,choices:st.choices.slice(),flags:JSON.parse(JSON.stringify(st.flags||{})),seen:st.seen.slice(),route:st.route,chapter:st.chapter,sceneTime:st.sceneTime,label:(SCN[st.currentScene]||{}).p||''};
    st.checkpoints=[...(st.checkpoints||[]).filter(x=>x.scene!==cp.scene),cp].slice(-12);
    saveNow();
  }
  _showCP(list);
};

async function restoreCP(slotId,idx){
  const d=await dbGet(slotId);
  if(!d||!d.checkpoints||!d.checkpoints[idx])return;
  const cp=d.checkpoints[idx];
  st=Object.assign({},d,{currentScene:cp.scene,choices:cp.choices,flags:cp.flags,seen:cp.seen,route:cp.route,chapter:cp.chapter,sceneTime:cp.sceneTime,gameOver:false,checkpoints:d.checkpoints.slice(0,idx)});
  audio();
  go(cp.scene);
}

function openCP(slotId,d){
  const cps=d.checkpoints||[];
  $('#mT').textContent='ย้อนไปจุดตัดสินใจ';
  const body=$('#mB');
  body.innerHTML='';
  if(!cps.length){body.textContent='ยังไม่มีจุดตัดสินใจที่บันทึกไว้'}
  else{
    cps.map((c,i)=>({c,i})).reverse().forEach(({c,i})=>{
      const b=document.createElement('button');
      b.className='btn';
      b.style.cssText='width:100%;text-align:left;margin-top:8px;font-size:13px';
      b.textContent=(c.label||'ฉาก')+' · '+(c.sceneTime||'');
      b.onclick=()=>{closeM();ask('ย้อนไปจุดนี้?','ความคืบหน้าหลังจุดนี้จะถูกลบ และจะเริ่มเล่นจากจุดตัดสินใจนี้',()=>restoreCP(slotId,i),'ย้อนกลับ')};
      body.appendChild(b);
    });
  }
  $('#mOk').textContent='ปิด';
  $('#mOk').onclick=closeM;
  $('#modal').classList.add('on');
}

const _renderCP=renderSlots;
renderSlots=async function(){
  await _renderCP();
  const all=await dbAll();
  document.querySelectorAll('#slotList .card').forEach((c,i)=>{
    const d=all[i];
    if(!d||!(d.checkpoints||[]).length||mode!=='load')return;
    const b=document.createElement('button');
    b.className='btn';b.textContent='ย้อนไปจุดตัดสินใจ';
    b.style.marginTop='6px';
    b.onclick=()=>openCP(i+1,d);
    c.appendChild(b);
  });
};

epBtn.textContent='UNLOCKED EPISODES';
const _epHead=epSec.querySelector('h2');if(_epHead)_epHead.textContent='UNLOCKED EPISODES';

/* ---------- ช่องเซฟ 6 ช่อง (ช่อง 1-3 เดิมใช้ได้ตามเดิม) ---------- */
const SLOT_IDS=[1,2,3,4,5,6];
async function getSlots(){return Promise.all(SLOT_IDS.map(i=>dbGet(i)))}

renderSlots=async function(){
  const all=await getSlots();
  const list=$('#slotList');
  list.innerHTML='';
  SLOT_IDS.forEach(i=>{
    const d=all[i-1];
    const el=document.createElement('div');
    el.className='card';
    if(!d){
      el.innerHTML='<div class="row"><h4>ช่อง '+i+'</h4><span class="tag">ว่าง</span></div><div class="thumb bg-black"></div><div class="meta">ยังไม่มีข้อมูลบันทึก</div><div class="cards-btns">'+(mode==='new'?'<button class="btn pri" data-a="new" data-i="'+i+'">NEW GAME</button>':'<button class="btn" disabled>'+(mode==='save'?'SAVE GAME':'LOAD GAME')+'</button>')+(mode==='save'?'<button class="btn pri" data-a="save" data-i="'+i+'">SAVE GAME</button>':'')+'</div>';
    }else{
      const s=SCN[d.currentScene]||{};
      const img=bgImg(s);
      const dt=d.updatedAt?new Date(d.updatedAt).toLocaleString('th-TH'):'-';
      el.innerHTML='<div class="row"><h4>ช่อง '+i+'</h4>'+(d.gameOver?'<span class="tag over">GAME OVER</span>':'<span class="tag">'+(d.character||'Sung')+'</span>')+'</div><div class="thumb bg-'+(s.bg||'black')+'"></div><div class="meta">เส้นทาง: '+(d.route||'-')+' · '+(d.chapter||'')+'<br>ฉาก: '+(s.p||'-')+' · เวลาในเรื่อง '+(d.sceneTime||'-')+'<br>บันทึกเมื่อ '+dt+'</div><div class="bar"><i style="width:'+(d.progress||0)+'%"></i></div><div class="meta">ความคืบหน้า '+(d.progress||0)+'% · ตัวเลือก '+(d.choices||[]).length+' ครั้ง</div><div class="cards-btns">'+(mode==='new'?'<button class="btn pri" data-a="new" data-i="'+i+'">NEW GAME</button>':'')+(mode==='load'?'<button class="btn pri" data-a="load" data-i="'+i+'">CONTINUE</button>':'')+(mode==='save'?'<button class="btn pri" data-a="save" data-i="'+i+'">SAVE GAME</button>':'')+'<button class="btn" data-a="del" data-i="'+i+'">DELETE SAVE</button></div>';
      if(img){const t=el.querySelector('.thumb');t.style.backgroundImage='url('+img+')';t.style.backgroundSize='cover';t.style.backgroundPosition='center'}
      if(mode==='load'&&(d.checkpoints||[]).length){const b=document.createElement('button');b.className='btn';b.textContent='ย้อนไปจุดตัดสินใจ';b.style.marginTop='6px';b.onclick=()=>openCP(i,d);el.appendChild(b)}
    }
    list.appendChild(el);
  });
  list.querySelectorAll('button[data-a]').forEach(b=>b.onclick=()=>slotAct(b.dataset.a,+b.dataset.i,all[+b.dataset.i-1]));
};

cont=async function(){
  const all=(await getSlots()).filter(Boolean).sort((a,b)=>b.updatedAt-a.updatedAt);
  if(!all.length){ask('ยังไม่มีข้อมูล','ยังไม่มีช่องบันทึกที่ทำต่อได้',null,'ตกลง');return}
  st=all[0];audio();go(st.currentScene);
};

/* ปุ่มล้างข้อมูลทั้งหมด: ลบครบทุกช่อง */
$('#settings .card').lastElementChild.onclick=()=>ask('ล้างข้อมูลทั้งหมด?','ข้อมูลเซฟทั้ง 6 ช่องจะถูกลบถาวรและกู้คืนไม่ได้',async()=>{for(const i of SLOT_IDS){await dbDel(i)}st=null;alert_('ล้างข้อมูลทั้งหมดแล้ว')},'ล้างทั้งหมด');

const _pickUI=pick;
pick=function(c){liftBox(0);_pickUI(c)};

/* ---------- reset all saves (ล้างข้อมูลทั้งหมด) ---------- */
const resetBtn=document.createElement('button');
resetBtn.className='btn';
resetBtn.textContent='ล้างข้อมูลเซฟทั้งหมด';
resetBtn.style.borderColor='#6b1020';
resetBtn.onclick=()=>ask('ล้างข้อมูลทั้งหมด?','ข้อมูลเซฟทั้ง 3 ช่องจะถูกลบถาวรและกู้คืนไม่ได้',async()=>{
  await dbDel(1);await dbDel(2);await dbDel(3);
  st=null;
  alert_('ล้างข้อมูลทั้งหมดแล้ว');
},'ล้างทั้งหมด');
$('#settings .card').appendChild(resetBtn);
