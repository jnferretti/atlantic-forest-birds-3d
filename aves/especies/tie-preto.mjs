// Tachyphonus coronatus, macho adulto. Contorno traçado em foto CC BY do iNaturalist; medidas do AVONET.
import {molde,c,sm,mix,H,li,lisa,orla,barras,rampa} from '../gerador/molde.mjs';
const AZUL=c(0x1a1c24),AZULP=c(0x272b3a),COROA=c(0xc2141a);
export default molde({
  chave:'tie-preto',nome:'Tiê-preto',cientifico:'Tachyphonus coronatus',semente:47,px:45,pe:[545,835],
  medidas:{asa:83.9,sec:69.3,cauda:76.8,tarso:21.5,bicoLarg:6.3,bicoAlt:7.4},
  D:[[375,697],[400,672],[430,640],[462,612],[500,585],[540,560],[580,540],[612,520],[632,495],[650,470],[672,446],[700,435],[728,434],[752,440],[768,449],[776,455]],
  V:[[365,768],[410,765],[455,757],[500,762],[545,768],[590,760],[640,728],[690,690],[725,645],[741,595],[745,555],[752,530],[762,512],[768,500],[774,493],[778,488]],
  // a faixa vermelha do alto da cabeça fica quase escondida
  cor:({k,t,r,r2})=>k>10.6&&k<13.6&&t<.34?(r2>.35?[COROA,AZUL]:[AZUL,AZULP]):[mix(AZUL,c(0x16171d),r),AZULP],
  olho:{p:[737,460],r:.27},
  bico:{cima:[776,452],boca:[769,478],baixo:[780,491],ponta:[833,468],w:.5,curva:1.9,gonis:1.4,cor:(x,h,sup)=>sup?mix(c(0x1a1b20),c(0x35373f),h*.4):mix(c(0xa9b4c4),c(0x2a2c34),sm(.35,.85,x))},
  asa:{punho:[705,635],ponta:[400,690],maior:0x1b2030,media:0x1c2233,menor:0x1d2438,forro:0xe8e6e0},
  cauda:{base:[385,735],ponta:[105,868],perfil:m=>1-.05*m*m},
  perna:{cor:[c(0x34353a),c(0x5a5c64)],calcao:0x12141c},
  pintas:{primaria:orla(0x111217,0x1a1c24,0x2a3146,.12),secundaria:orla(0x111218,0x1b1e27,0x2b334a,.2),terciaria:orla(0x12141b,0x1d212c,0x2c354d,.2),retriz:orla(0x101116,0x1a1d26,0x2a3147,.2),coberta:rampa(.6)},
  ficha:{comprimento:'cerca de 18 cm',peso:'cerca de 29 g',asa:'84 mm',bico:'19 mm',cauda:'77 mm',tarso:'22 mm'}
});
