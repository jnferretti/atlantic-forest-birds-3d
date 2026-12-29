// Macho adulto. Perfil desenhado em unidades arbitrárias, medidas e ritmos estimados.
import {molde,c,s,sm,mix,orla,rampa} from '../gerador/molde.mjs';
const DORSO=c(0x12453e),BRILHO=c(0x286152),SOMBRA=c(0x112927),FERRUGEM=c(0x9f4024),COBRE=c(0xc66234);
const branco=[c(0xe6e5dc),c(0xfffdf5)];
// Manchas claras separadas pela ráquis.
const orlada=orla(0x112927,0x12453e,0x286152,.1);
const manchas=(n,forca)=>(q,u,r,l,v)=>{
  const z=Math.hypot(((n*u+.12)%1-.5)/.22,(r-.62)/.33);
  return mix(orlada(q,u,r,l,v),s(0xf6f5ed),forca*sm(1,.7,z)*sm(.25,.45,u));
};
export default molde({
  chave:'martim-pescador-verde',nome:'Martim-pescador-verde',cientifico:'Chloroceryle amazona',semente:222,
  px:35,pe:[482,522],jeito:'tirano',gordo:.88,testa:.90,claro:.76,
  densidade:.81,medidas:{asa:128,sec:99,cauda:81,tarso:15,bicoLarg:13,bicoAlt:15},
  D:[[247,401],[285,367],[326,329],[365,297],[408,263],[451,232],[493,207],[525,187],[540,156],[543,117],[580,83],[628,66],[679,65],[728,79],[769,105],[800,137]],
  V:[[269,452],[325,465],[385,474],[445,479],[501,476],[556,461],[608,433],[652,393],[680,350],[692,305],[691,267],[707,241],[742,224],[772,210],[792,195],[800,188]],
  cor:({x,y,k,t,r})=>{
    // Peito anterior abaixo do colar. O limite acompanha a garganta em perfil.
    if(t>1.31&&y>277+.15*(x-675)&&x>617&&y<388)return [FERRUGEM,COBRE];
    if(k>8.55){
      if(t<1.04&&k<11.7)return {cor:DORSO,ponta:BRILHO,L:2.67*(.85+.3*r),lift:.45,cel:'solta1'};
      if(y>215+.32*(685-x)||t>2.45)return branco;

      return t>1.42?[SOMBRA,DORSO]:[DORSO,BRILHO];
    }
    if(k>7.08)return branco;
    if(t<1.43)return [DORSO,BRILHO];
    if(t>1.92)return branco;
    if(t<2.18&&k>1.5&&r<.56)return [DORSO,BRILHO];
    return branco;
  },
  olho:{p:[707,151],r:.41,iris:[0x382619,0x795434],pele:0x192122,palpebra:0x414444},
  bico:{cima:[800,137],boca:[766,164],baixo:[800,188],ponta:[1062,165],w:.59,altura:1.23,curva:1.06,gonis:1.23,fina:1.2,inf:.99,
    cor:(u,h,sup)=>mix(sup?c(0x171b1e):c(0x292923),c(0x545555),.32*h)},
  asa:{punho:[646,319],ponta:[224,459],sec:9,maior:0x12453e,media:0x12453e,menor:0x286152,forro:0xeeeae0},
  cauda:{base:[265,426],ponta:[24,552],perfil:m=>1-0.095*m*m,larg:1.38},
  perna:{cor:[c(0x393838),c(0x68645a)],calcao:0xeee9df,grosso:1.15,incl:32,dedos:1.23},
  pintas:{primaria:manchas(6,0),secundaria:manchas(5,0),terciaria:orlada,retriz:manchas(6,0.34),coberta:rampa(.68)},
  mov:{hz:8.5,amp:51,meio:8,flaps:6,ciclos:7,leque:1.8,cauda:3},canto:{incl:4,abre:0.03},
  ficha:{comprimento:'≈ 29 cm',peso:'≈ 110 g',asa:'≈ 128 mm',bico:'≈ 75 mm',cauda:'≈ 81 mm',tarso:'≈ 15 mm'}
});
