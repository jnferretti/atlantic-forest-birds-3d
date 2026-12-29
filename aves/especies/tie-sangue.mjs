// Ramphocelus bresilia, macho adulto. Contorno traçado em foto CC BY do iNaturalist; medidas do AVONET.
import {molde,c,sm,mix,H,li,lisa,orla,barras,rampa} from '../gerador/molde.mjs';
const VERM=c(0xe2100c),VERMP=c(0xf4231a),ESC=c(0xb00c0c),PRETO=c(0x1c1213);
export default molde({
  chave:'tie-sangue',nome:'Tiê-sangue',cientifico:'Ramphocelus bresilia',semente:127,px:49,pe:[575,612],
  medidas:{asa:82.3,sec:70.7,cauda:80.2,tarso:21,bicoLarg:6.7,bicoAlt:7.6},
  D:[[338,535],[365,478],[390,430],[420,385],[455,345],[495,305],[535,270],[572,238],[600,205],[622,172],[645,145],[675,115],[715,95],[755,91],[795,98],[825,110]],
  V:[[395,555],[440,553],[485,551],[530,545],[580,520],[630,480],[675,435],[712,390],[738,340],[752,290],[762,245],[780,220],[800,205],[818,190],[830,178],[838,168]],
  cor:({k,t,r})=>{const d=t<1.2&&k<8&&k>3?.35:0;return[mix(mix(VERM,ESC,r*.35),ESC,d),VERMP];},
  olho:{p:[768,127],r:.29,iris:[0x4a0f0c,0x7a1c16],pele:0x8a1412,borda:0x2a0c0a,palpebra:0xb81810},
  // a base branca e inchada do bico só existe no macho
  bico:{cima:[833,121],boca:[806,148],baixo:[828,167],ponta:[894,153],w:.54,curva:1.7,gonis:1.6,gancho:.02,cor:(x,h,sup)=>sup?mix(c(0x141316),c(0x34333a),h*.4):mix(c(0xf4f3f0),c(0x17161a),sm(.66,.74,x))},
  asa:{punho:[692,372],ponta:[340,535],maior:0x111218,media:0x15161b,menor:0x191a20,forro:0x15151b,maiorP:0x101217},
  cauda:{base:[390,540],ponta:[222,762],perfil:m=>1-.10*m*m,fechada:1.5,larg:1.39},
  perna:{cor:[c(0x3a3a40),c(0x6a6a72)],calcao:0x2a1616},
  pintas:{primaria:orla(0x0c0d12,0x13151a,0x28292f,.12),secundaria:orla(0x101116,0x16171c,0x2b2b31,.16),terciaria:orla(0x121318,0x191a20,0x2d2e34,.2),retriz:orla(0x0d0e12,0x15171b,0x22252e,.16),coberta:rampa(.7)},
  ficha:{comprimento:'cerca de 19 cm',peso:'cerca de 33 g',asa:'82 mm',bico:'18 mm',cauda:'80 mm',tarso:'21 mm'}
});
