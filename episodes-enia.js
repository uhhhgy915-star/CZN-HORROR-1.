/* UNLOCKED EPISODES ของเอเนีย */
const EN_CH=[['NA1','ชีวิตประจำวัน'],['NA6','คนพิเศษ'],['NA10','น้องสาว'],['NA14','สิ่งที่อยู่ข้างหลัง'],['NA19','สองปีก่อน'],['NA23','คำสั่งสุดท้าย'],['NA27','กอดครั้งสุดท้าย']];
const EN_END=['ENIA_E1','ENIA_E1_COLD','ENIA_E2','ENIA_AFTER'];
const _goEN=go;
go=function(id){
  _goEN(id);
  if((EN_CH.some(c=>c[0]===id)||EN_END.includes(id))&&!ROUTES[id]){ROUTES[id]=true;dbPut({slotId:0,routes:ROUTES}).catch(()=>{})}
};
async function openEpisodesAll(){
  openEpisodes();
  $('#epList .meta').textContent='ซุง · จบแล้ว '+['A','B','C','D'].filter(k=>ROUTES[k]).length+'/4 เส้นทาง';
  /* นับรวมเซฟเก่าที่เคยเล่นไว้ก่อนอัปเดต */
  const seen=new Set();
  try{(await getSlots()).forEach(d=>d&&(d.seen||[]).forEach(x=>seen.add(x)))}catch(e){}
  const has=id=>ROUTES[id]||seen.has(id);
  const ended=EN_END.some(has);
  const card=(title,ok,info)=>'<div class="card"'+(ok?'':' style="opacity:.5"')+'><div class="row"><h4>'+title+'</h4><span class="tag">'+(ok?'ปลดแล้ว':'ยังล็อก')+'</span></div><div class="meta">'+info+'</div></div>';
  let h='<div class="meta" style="color:var(--gold);margin-top:8px">เอเนีย</div>';
  EN_CH.forEach((c,i)=>{const next=EN_CH[i+1],ok=next?has(next[0]):ended;h+=card('Chapter '+(i+1)+' · '+(ok||has(c[0])?c[1]:'???'),ok,ok?'เล่นผ่านบทนี้แล้ว':'เล่นให้จบบทเพื่อปลดล็อก')});
  h+=card('ตอนจบของเอเนีย',ended,'พบแล้ว '+[has('ENIA_E1')||has('ENIA_E1_COLD'),has('ENIA_E2')||has('ENIA_AFTER')].filter(Boolean).length+'/2 แบบ');
  $('#epList').insertAdjacentHTML('beforeend',h);
}
epBtn.onclick=openEpisodesAll;
