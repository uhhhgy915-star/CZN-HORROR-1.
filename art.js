/* ภาพใหม่: วางไฟล์ new/01.webp ... new/50.webp ถ้าฉากมีภาพเดิมอยู่แล้ว สุ่ม 50/50 */
const ART={1:'SA2 SP_aenia_roof SP_aenia_confess SP_aenia_plain',2:'s_aenia AH3 NA5 NA12 NA13 NA_STUDY NA24 NA24B NA_RESEARCH2',3:'BH9 BH9N BH1 NA15',4:'SP_fest NA_FEST',5:'SP_rain NA_RAIN NA_RAIN3',6:'D1 NA8 NA9',
7:'A5 A6',8:'A7 A9 A_end',9:'A11 A12',10:'AH1',11:'B1 A2_room SEC_letter',12:'SEC_photo SEC_phone',13:'A2_memory',14:'B3 B_go',15:'B4 B5 B7',16:'AH5 AH_D AH6',
17:'AH7 AH8 AH9',18:'AH10W AH10R AH11',19:'AH2 BH2',20:'B_clue SP_chon BH8',21:'BH3 BH4 SP_aenia_nurse',22:'BH5 BH5b',23:'C1 C2 C_end C_ev1 C_ev2 C_ev3 C_ev4 SC_note EA4',24:'SP_bank SP_bank2',
25:'D5 D_ev1 D_ev4 D_ev5 D_clue',26:'D_ev6',27:'D_last',28:'EA12 EA15',29:'EB8 EB12',30:'EC10 EC11',31:'ED6 ED9',
32:'NA_FAM3 NA22 NA25 NA25A NA25B NA_RAIN2',33:'NA1 NA1A NA1B NA2 NA11 NA17 NA18A ENIA_AFTER',34:'NA18B',35:'NA5A NA5B NA6 NA16',36:'NA7',37:'NA_BATH',38:'NA_MEMORY',39:'NA_SECRET',40:'BEAT_aff_1 BEAT_aff_2 BEAT_askDad_0 BEAT_secretLetter_3 BEAT_heardDemon_4 BEAT_toldSung_5 BEAT_askedSister_6 BEAT_sungStays_7',
41:'NA3',42:'NA10',43:'NA14 NA18 NA23 NA_DEMON',44:'NA_MIRROR NA_MIRROR2',45:'NA_PHONE',46:'NA19 NA20 NA21 NA_FAM1 NA_FAM2',47:'NA27 NA27B NA27C NA28 NA29',48:'NA_FEST2 NA_FEST3',49:'NA_SECRET2',50:'ENIA_E1 ENIA_E1_COLD'};
/* รูปเดิมที่ใช้แทนในฉากที่ยังว่าง */
const OLD={11:'scene-bedroom-night.webp',2:'scene-biology.webp',7:'scene-mom-sofa.webp',8:'scene-house-empty.webp',9:'scene-bathroom-door.webp',15:'scene-corridor-walk.webp'};
const HAVE={};
for(const n in ART){const src=''+String(n).padStart(2,'0')+'.webp',i=new Image();i.onload=()=>HAVE[n]=src;i.src=src}
const _goArt=go;
go=function(id){
  _goArt(id);
  const n=Object.keys(ART).find(k=>ART[k].split(' ').includes(id));if(!n)return;
  const old=SCENE_CG[id]||OLD[n]||PLACE_IMG[(SCN[id]||{}).p];
  const pool=[old,HAVE[n]||HAVE[{46:1,48:4}[n]]].filter(Boolean);/* ยังไม่มีภาพ 46/48 ให้ใช้ 01/04 */
  if(pool.length)$('#bg').style.backgroundImage='url('+pool[Math.floor(Math.random()*pool.length)]+')';
};
