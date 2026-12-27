/* AUDIO — เพลงประกอบ (mp3), เสียงร้องไห้ (mp3), เสียงหลอนสังเคราะห์ และการควบคุมระดับเสียงแยกกัน */
const MUSIC={school:'bgm-normal.mp3',home:'bgm-normal.mp3',room:'bgm-normal.mp3',hall:'bgm-normal.mp3',snk:'bgm-normal.mp3',
  ghost:'bgm-mystery.mp3',mansion:'bgm-mystery.mp3',bath:'bgm-mystery.mp3',old:'bgm-mystery.mp3',black:'bgm-mystery.mp3'};
const CRY_SCENES=['s_cry','A12'];
const SCARE={s_ghost:'stinger',s_plate:'crash',A10:'stinger',A9:'drip',A11:'drip',B3:'stinger',B5:'thud',B6:'stinger',B_go:'thud'};

let actx=null,bgmEl=null,bgmName='',muted=false;
let vol={bgm:.3,sfx:.5};

function audio(){
  if(!actx){try{actx=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}
  if(actx&&actx.state==='suspended')actx.resume();
}
function setVol(v){vol.bgm=v/100;$('#volV').textContent=v+'%';if(bgmEl&&!muted)bgmEl.volume=vol.bgm}
function setSfx(v){vol.sfx=v/100;$('#sfxV').textContent=v+'%'}
function toggleMute(){muted=!muted;if(bgmEl)bgmEl.volume=muted?0:vol.bgm;$('#muteB').textContent=muted?'เปิดเสียงทั้งหมด':'ปิดเสียงทั้งหมด'}

function playMusic(f){
  if(f===bgmName)return;
  bgmName=f;
  if(bgmEl){const old=bgmEl;const t=setInterval(()=>{old.volume=Math.max(0,old.volume-.05);if(old.volume<=0){clearInterval(t);old.pause()}},80)}
  if(!f)return;
  const a=new Audio(f);a.loop=true;a.volume=0;a.onplaying=()=>note('');a.onerror=()=>note('ไม่พบไฟล์เพลง '+f);a.play().catch(()=>{pendingPlay=true;note('แตะหน้าจอหนึ่งครั้งเพื่อเปิดเพลง')});bgmEl=a;
  let v=0;const up=setInterval(()=>{v+=.03;a.volume=Math.min(muted?0:vol.bgm,v);if(v>=vol.bgm)clearInterval(up)},100);
}
function playFile(f){if(muted)return;const a=new Audio(f);a.volume=vol.sfx;a.play().catch(()=>{})}

function tone(type,f0,f1,dur,g){
  if(!actx||muted)return;const t=actx.currentTime;
  const o=actx.createOscillator(),gn=actx.createGain();
  o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);
  gn.gain.setValueAtTime(g*vol.sfx,t);gn.gain.exponentialRampToValueAtTime(.001,t+dur);
  o.connect(gn).connect(actx.destination);o.start(t);o.stop(t+dur);
}
function noiseBurst(dur,g){
  if(!actx||muted)return;const n=Math.floor(actx.sampleRate*dur);
  const b=actx.createBuffer(1,n,actx.sampleRate),d=b.getChannelData(0);
  for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);
  const s=actx.createBufferSource();s.buffer=b;const gn=actx.createGain();gn.gain.value=g*vol.sfx;
  s.connect(gn).connect(actx.destination);s.start();
}
const FX={
  crash:()=>{noiseBurst(.8,.9);tone('square',900,120,.6,.2)},
  thud:()=>{tone('sine',120,30,1.2,.9)},
  stinger:()=>{tone('sawtooth',880,220,1.5,.25);setTimeout(()=>tone('sawtooth',466,110,1.2,.2),200)},
  drip:()=>{tone('sine',1400,500,.25,.3)}
};
function sfx(n){if(FX[n])FX[n]()}

let pendingPlay=false;
function note(m){let el=document.getElementById('aNote');if(!el){el=document.createElement('div');el.id='aNote';el.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:6px;z-index:99;background:rgba(0,0,0,.85);border:1px solid #b3122e;color:#c9a24a;padding:6px 12px;font-size:12px;border-radius:4px;pointer-events:none;max-width:90%;text-align:center';document.body.appendChild(el)}el.textContent=m;el.style.display=m?'block':'none'}
/* เบราว์เซอร์บล็อกเสียงจนกว่าจะมีการแตะหน้าจอ จึงลองเล่นเพลงที่ค้างไว้ทุกครั้งที่แตะ */
const unlock=()=>{audio();if(pendingPlay&&bgmEl&&!muted){pendingPlay=false;bgmEl.play().catch(()=>{pendingPlay=true})}};
document.addEventListener('pointerdown',unlock);
document.addEventListener('keydown',unlock);

/* ดีเลย์ 3 วินาทีหลังข้อความพิมพ์เสร็จ ก่อนจะกดข้ามไปบรรทัดถัดไปได้ */
let readyAt=0;
advance=function(){
  if(choiceOn)return;
  if(typing){finish();return}
  if(Date.now()<readyAt)return;
  if(qi<queue.length){nextLine();return}
  if(onDone){const d=onDone;onDone=null;$('#next').classList.remove('on');d()}
};
finish=function(){
  clearTimeout(timer);
  if(!typing)return;
  typing=false;
  $('#txt').textContent=full;
  readyAt=Date.now()+3000;
  setTimeout(()=>{if(!typing&&!choiceOn&&(qi<queue.length||onDone))$('#next').classList.add('on')},3000);
};

/* ล็อกการแตะ 3 วินาทีต่อบรรทัด: นับจากตอนแสดงข้อความ */
const _nextLineBase=nextLine;
nextLine=function(){_nextLineBase();readyAt=Date.now()+3000};
advance=function(){
  if(Date.now()<readyAt)return;
  if(choiceOn)return;
  if(typing){finish();return}
  if(qi<queue.length){nextLine();return}
  if(onDone){const d=onDone;onDone=null;$('#next').classList.remove('on');d()}
};
finish=function(){
  clearTimeout(timer);
  if(!typing)return;
  typing=false;
  $('#txt').textContent=full;
  setTimeout(()=>{if(!typing&&!choiceOn&&(qi<queue.length||onDone))$('#next').classList.add('on')},Math.max(0,readyAt-Date.now()));
};

/* ปรับความคืบหน้า: เมื่อจบบทของเส้นทางใดก็ตาม ความคืบหน้าเป็น 100% */
const ENDINGS=['BX_END','AH_END','D_END'];
saveNow=async function(){
  if(!st)return;
  st.updatedAt=Date.now();
  st.progress=st.seen.some(x=>ENDINGS.includes(x))?100:Math.round(st.seen.length/TOTAL*100);
  await dbPut(JSON.parse(JSON.stringify(st)));
};

/* ===== เมนูหลัก: เสียงสยองขวัญ ตัดทันทีเมื่อเข้าเกม ===== */
const _toMenuBase=toMenu;
toMenu=function(){_toMenuBase();playMusic('bgm-mystery.mp3')};
playMusic('bgm-mystery.mp3');

/* ===== ป้ายภาษาไทยที่อ่านง่าย ===== */
const LABELS={'START GAME':'เริ่มเกมใหม่','CONTINUE':'เล่นต่อ','LOAD GAME':'โหลดเกม','SETTINGS':'ตั้งค่า','CREDITS':'เครดิต','HISTORY':'ประวัติ','NEW GAME':'เริ่มใหม่','SAVE GAME':'บันทึก','DELETE SAVE':'ลบข้อมูล','BACK':'กลับ','MAIN MENU':'หน้าหลัก','RETRY':'เล่นใหม่','MENU':'เมนู'};
function relabel(){document.querySelectorAll('button').forEach(b=>{const t=b.textContent.trim();if(LABELS[t])b.textContent=LABELS[t]})}
new MutationObserver(relabel).observe(document.body,{childList:true,subtree:true});
relabel();

/* hook into scene changes without rewriting the engine */
const _go=go;
go=function(id){
  const s=SCN[id];
  if(s){
    audio();
    playMusic(s.music||MUSIC[s.bg]||'bgm-normal.mp3');
    if(CRY_SCENES.includes(id))setTimeout(()=>playFile('sfx-cry.mp3'),400);
    if(SCARE[id])setTimeout(()=>sfx(SCARE[id]),300);
  }
  _go(id);
};
