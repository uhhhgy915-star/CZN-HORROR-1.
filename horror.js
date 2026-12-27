/* บรรยากาศหลอน: เสียงสังเคราะห์จากเบราว์เซอร์ (ไม่ใช้ไฟล์เสียง) */
let amb=null,curId='',beat=0;
const R=(a,b)=>a+Math.random()*(b-a);
const live=()=>actx&&!muted&&vol.sfx>0;
function osc(type,f0,f1,dur,g,at=0,att=.02){
  if(!live())return;const t=actx.currentTime+at,o=actx.createOscillator(),a=actx.createGain();
  o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);
  a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(g*vol.sfx+.0002,t+att);a.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(a).connect(actx.destination);o.start(t);o.stop(t+dur+.05);
}
function hiss(dur,g,freq,type='bandpass',at=0){
  if(!live())return;const t=actx.currentTime+at,b=actx.createBuffer(1,Math.ceil(actx.sampleRate*dur),actx.sampleRate),d=b.getChannelData(0);
  for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const s=actx.createBufferSource(),f=actx.createBiquadFilter(),a=actx.createGain();s.buffer=b;f.type=type;f.frequency.value=freq;f.Q.value=4;
  a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(g*vol.sfx,t+dur*.3);a.gain.linearRampToValueAtTime(.0001,t+dur);
  s.connect(f).connect(a).connect(actx.destination);s.start(t);
}
const HFX={
  heart:()=>{for(let i=0;i<4;i++){osc('sine',70,35,.18,1,i*.9);osc('sine',60,32,.16,.7,i*.9+.22)}},
  knock:()=>{[0,.35,.7].forEach(t=>{osc('triangle',180,60,.14,.9,t,.005);hiss(.08,.5,600,'lowpass',t)})},
  phone:()=>{[0,.7].forEach(t=>{for(let i=0;i<6;i++)osc('square',i%2?880:1040,i%2?880:1040,.07,.12,t+i*.07)})},
  steps:()=>{for(let i=0;i<6;i++)hiss(.12,.8,i%2?220:300,'lowpass',i*.45)},
  creak:()=>{osc('sawtooth',90,240,.9,.12,0,.3);osc('sawtooth',97,210,.9,.1,.05,.3)},
  whisper:()=>{for(let i=0;i<5;i++)hiss(R(.25,.6),.5,R(1800,4200),'bandpass',i*R(.25,.45))},
  breath:()=>{hiss(1.2,.45,700);hiss(1.6,.35,450,'bandpass',1.5)},
  clock:()=>{for(let i=0;i<6;i++)osc('square',i%2?1500:2100,900,.03,.15,i,.003)},
  wind:()=>{hiss(3.5,.5,380);hiss(3,.3,620,'bandpass',.8)},
  screech:()=>{[1760,1865,2490].forEach(f=>osc('sawtooth',f,f*.7,1.1,.07,0,.4))}
};
/* โน้ตหลอน: กล่องดนตรีเพี้ยน และคอร์ดขัดหู */
function creepy(){
  const n=[659,622,523,494,440,415,330];let t=0,i=Math.floor(R(0,4));
  for(let k=0;k<5;k++){const f=n[(i+k*(k%2?1:2))%n.length]*R(.99,1.01);osc('sine',f,f*.985,1.6,.16,t,.01);osc('sine',f*2.01,f*2,.9,.05,t,.01);t+=R(.45,.9)}
  if(Math.random()<.5){osc('triangle',110,108,4,.18,.5,1.5);osc('triangle',116.5,117,4,.15,.5,1.5)}
}
/* เสียงพื้นหลังต่ำ ๆ ที่ค่อย ๆ ดังขึ้น */
function drone(level){
  if(!actx)return;
  if(!amb){const g=actx.createGain();g.gain.value=0;g.connect(actx.destination);
    [55,58.3,82.4].forEach(f=>{const o=actx.createOscillator();o.type='triangle';o.frequency.value=f;o.connect(g);o.start()});amb=g}
  amb.gain.setTargetAtTime(muted?0:level*vol.sfx,actx.currentTime,2.5);
}
const DARK={ghost:1,mansion:1,bath:1,old:1,black:1};
const BY_BG={school:['wind','clock'],hall:['steps','whisper','clock'],room:['clock','breath','creak'],home:['clock','creak','knock'],snk:['clock','steps'],
  ghost:['whisper','wind','screech'],mansion:['creak','wind','steps','whisper'],bath:['breath','whisper','heart'],old:['creak','wind','whisper','steps'],black:['heart','breath','screech']};
const WORDS=[[/เคาะ/,'knock'],[/โทรศัพท์|สายเรียกเข้า|มือถือสั่น|โทรมา/,'phone'],[/ฝีเท้า|วิ่ง|ก้าว|เดินตาม/,'steps'],[/ประตู|เอี๊ยด/,'creak'],
  [/กระซิบ|เสียงเรียก|เงา/,'whisper'],[/หายใจ|หอบ/,'breath'],[/นาฬิกา/,'clock'],[/ลม|หน้าต่าง|ฝน/,'wind'],[/กรีดร้อง|กรี๊ด|ศพ|เลือด|ผี/,'screech'],[/ใจเต้น|หัวใจ|กลัว|ตัวสั่น|ขนลุก/,'heart']];
const scene=()=>SCN[curId]||{};
const _goH=go;
go=function(id){
  curId=id;beat=0;_goH(id);
  const s=scene(),d=DARK[s.bg];
  audio();drone(d?.09:.035);
  const l=BY_BG[s.bg]||['clock'];
  setTimeout(()=>{if(curId===id){HFX[l[Math.floor(R(0,l.length))]]();if(d)creepy()}},900);
};
const _nextH=nextLine;
nextLine=function(){
  _nextH();if(qi<1||!curId)return;
  const line=queue[qi-1],text=line?line[1]:'';
  const hit=WORDS.find(w=>w[0].test(text));
  if(hit)HFX[hit[1]]();
  if(++beat%5===0){creepy();drone(Math.min(.16,(DARK[scene().bg]?.09:.035)+beat*.004))}
};
setInterval(()=>{
  if(!curId){return}
  if(amb&&muted)drone(0);
  if(!document.hidden&&Math.random()<(DARK[scene().bg]?.6:.25))creepy();
},9000);
const _menuH=toMenu;
toMenu=function(){curId='';drone(0);_menuH()};

/* เพลงปกติเหลือเฉพาะช่วงกลางวันที่โรงเรียนต้นเรื่อง นอกนั้นใช้เพลงหลอน */
const CALM=['s_start','A2','A3','A4','NA1','NA1A','NA1B'];
const _playH=playMusic;
playMusic=function(f){
  if(f==='bgm-normal.mp3'&&!CALM.includes(curId))f='bgm-mystery.mp3';
  _playH(f);
};
