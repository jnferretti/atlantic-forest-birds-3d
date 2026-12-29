// Macho adulto. Perfil desenhado em unidades arbitrárias, medidas e ritmos estimados.
import {molde,c,s,sm,mix,orla,rampa} from '../gerador/molde.mjs';
const DORSO=c(0x405973),BRILHO=c(0x637e96),SOMBRA=c(0x222f40),FERRUGEM=c(0xa74929),COBRE=c(0xcc693a);
const branco=[c(0xe6e5dc),c(0xfffdf5)];
// Manchas claras separadas pela ráquis.
const orlada=orla(0x222f40,0x405973,0x637e96,.1);
const manchas=(n,forca)=>(q,u,r,l,v)=>{
  const z=Math.hypot(((n*u+.12)%1-.5)/.22,(r-.62)/.33);
  return mix(orlada(q,u,r,l,v),s(0xf6f5ed),forca*sm(1,.7,z)*sm(.25,.45,u));
};
export default molde({
  chave:'martim-pescador-grande',nome:'Martim-pescador-grande',cientifico:'Megaceryle torquata',semente:221,
  px:25,pe:[482,522],jeito:'tirano',gordo:.97,testa:.98,claro:.76,
  densidade:.84,medidas:{asa:191,sec:150,cauda:116,tarso:22,bicoLarg:19,bicoAlt:21},
  D:[[247,401],[285,367],[326,329],[365,297],[408,263],[451,232],[493,207],[525,187],[540,156],[520,103],[580,83],[628,66],[679,65],[728,79],[769,105],[800,137]],
  V:[[269,452],[325,465],[385,474],[445,479],[501,476],[556,461],[608,433],[652,393],[680,350],[692,305],[691,267],[707,241],[742,224],[772,210],[792,195],[800,188]],
  cor:({x,y,k,t,r})=>{
    // Peito anterior abaixo do colar. O limite acompanha a garganta em perfil.
    if(t>1.31&&y>258+.12*(x-675)&&x>366)return [FERRUGEM,COBRE];
    if(k>8.55){
      if(t<1.04&&k<11.7)return {cor:DORSO,ponta:BRILHO,L:3.05*(.85+.3*r),lift:.38,cel:'solta1'};
      if(y>215+.32*(685-x)||t>2.45)return branco;
      if(x>745&&x<779&&y<149&&y>132&&t>1.18)return branco;
      return t>1.42?[SOMBRA,DORSO]:[DORSO,BRILHO];
    }
    if(k>7.55)return branco;
    if(t<1.43)return [DORSO,BRILHO];
    if(k>1.6)return [FERRUGEM,COBRE];
    return branco;
  },
  olho:{p:[707,151],r:.63,fundo:.35,livre:1.32,anelFundo:.38,iris:[0x382619,0x795434],pele:0x192122,palpebra:0x414444},
  bico:{cima:[800,137],boca:[766,164],baixo:[800,188],ponta:[1042,168],altura:1.20,curva:1.18,gonis:1.23,fina:1.2,inf:.99,
    cor:(u,h,sup)=>mix(sup?c(0x171b1e):mix(c(0xb29a74),c(0x353533),sm(.38,.85,u)),c(0x545555),.32*h)},
  asa:{punho:[646,319],ponta:[194,459],sec:9,maior:0x405973,media:0x405973,menor:0x637e96,forro:0xeeeae0},
  cauda:{base:[265,426],ponta:[24,552],perfil:m=>1-0.075*m*m,larg:1.97},
  perna:{cor:[c(0x393838),c(0x68645a)],calcao:0xeee9df,grosso:1.15,incl:32,dedos:1.23},
  pintas:{primaria:manchas(6,.82),secundaria:manchas(5,.82),terciaria:orlada,retriz:manchas(6,0.98),coberta:rampa(.68)},
  mov:{hz:6,amp:48,meio:7,flaps:5,ciclos:7,leque:2.1,cauda:4},canto:{incl:5,abre:0.045},
  ficha:{comprimento:'≈ 41 cm',peso:'≈ 310 g',asa:'≈ 191 mm',bico:'≈ 97 mm',cauda:'≈ 116 mm',tarso:'≈ 22 mm'}
});
