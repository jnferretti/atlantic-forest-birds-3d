// Macho adulto. Perfil desenhado em unidades arbitrárias, medidas e ritmos estimados.
import {molde,c,s,sm,mix,orla,rampa} from '../gerador/molde.mjs';
const DORSO=c(0x20493b),BRILHO=c(0x42694b),SOMBRA=c(0x172f28),FERRUGEM=c(0xab4925),COBRE=c(0xd67539);
const branco=[c(0xe6e5dc),c(0xfffdf5)];
// Manchas claras separadas pela ráquis.
const orlada=orla(0x172f28,0x20493b,0x42694b,.1);
const manchas=(n,forca)=>(q,u,r,l,v)=>{
  const z=Math.hypot(((n*u+.12)%1-.5)/.22,(r-.62)/.33);
  return mix(orlada(q,u,r,l,v),s(0xf6f5ed),forca*sm(1,.7,z)*sm(.25,.45,u));
};
export default molde({
  chave:'martim-pescador-pequeno',nome:'Martim-pescador-pequeno',cientifico:'Chloroceryle americana',semente:223,
  px:51,pe:[482,522],jeito:'tirano',gordo:.78,testa:.89,claro:.76,
  densidade:.69,medidas:{asa:81,sec:65,cauda:56,tarso:11,bicoLarg:9,bicoAlt:10},
  D:[[247,401],[285,367],[326,329],[365,297],[408,263],[451,232],[493,207],[525,187],[540,156],[562,137],[594,105],[636,87],[679,83],[728,92],[769,105],[800,137]],
  V:[[269,452],[325,465],[385,474],[445,479],[501,476],[556,461],[608,433],[652,393],[680,350],[692,305],[691,267],[707,241],[742,224],[772,210],[792,195],[800,188]],
  cor:({x,y,k,t,r})=>{
    // Peito anterior abaixo do colar. O limite acompanha a garganta em perfil.
    if(t>1.31&&y>287+.12*(x-675)&&x>610)return [FERRUGEM,COBRE];
    if(k>8.55){
      if(t<1.04&&k<11.7)return {cor:DORSO,ponta:BRILHO,L:1.53*(.85+.3*r),lift:.38,cel:'solta1'};
      if(y>215+.32*(685-x)||t>2.45)return branco;
      return t>1.42?[SOMBRA,DORSO]:[DORSO,BRILHO];
    }
    if(k>7.08)return branco;
    if(t<1.43)return [DORSO,BRILHO];
    if(k>7.1&&y>308)return [FERRUGEM,COBRE];
    if(t<2.18&&k>1.5&&r<.56)return [DORSO,BRILHO];
    return branco;
  },
  olho:{p:[707,151],r:.30,iris:[0x382619,0x795434],pele:0x192122,palpebra:0x414444},
  bico:{cima:[800,137],boca:[766,164],baixo:[800,188],ponta:[1014,168],altura:1,curva:1.18,gonis:1.23,fina:1.2,inf:.99,
    cor:(u,h,sup)=>mix(sup?c(0x171b1e):c(0x292923),c(0x545555),.32*h)},
  asa:{punho:[646,319],ponta:[253,459],sec:9,maior:0xffffff,media:0xffffff,menor:0x42694b,forro:0xeeeae0},
  cauda:{base:[265,426],ponta:[24,552],perfil:m=>1-0.12*m*m,larg:0.95},
  perna:{cor:[c(0x393838),c(0x68645a)],calcao:0xeee9df,grosso:1.15,incl:32,dedos:1.23},
  pintas:{primaria:manchas(6,.95),secundaria:manchas(5,.95),terciaria:orlada,retriz:manchas(6,0.91),coberta:(q,u,r,l,v)=>mix(s(0x20493b),s(0xfffefa),sm(.77,.86,u)*sm(.66,.35,r))},
  mov:{hz:12,amp:55,meio:10,flaps:5,ciclos:5,leque:1.5,cauda:2},canto:{incl:3,abre:0.02},
  ficha:{comprimento:'≈ 20 cm',peso:'≈ 35 g',asa:'≈ 81 mm',bico:'≈ 42 mm',cauda:'≈ 56 mm',tarso:'≈ 11 mm'}
});
