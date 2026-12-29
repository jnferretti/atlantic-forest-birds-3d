// Troglodytes musculus, adulto. Contorno traçado em foto CC BY do iNaturalist; medidas do AVONET (T. aedon s.l.).
import {molde,c,sm,mix,H,li,lisa,orla,barras,rampa} from '../gerador/molde.mjs';
const DORSO=c(0x7d5a3e),DORSOP=c(0x916a4a),BARRIGA=c(0xc79a72),BARRIGAP=c(0xd6ac84),FACE=c(0xb0906e),GARG=c(0xdcc4a2);
let m=0;const listra=()=>H(++m*3.1,5)>.5?c(0x9c7250):c(0x6e4e36);
export default molde({
  chave:'corruira',nome:'Corruíra',cientifico:'Troglodytes musculus',semente:71,densidade:.87,px:73,pe:[625,665],
  medidas:{asa:51.4,sec:44.9,cauda:41.1,tarso:20.1,bicoLarg:3,bicoAlt:3.1},
  D:[[290,378],[335,352],[385,328],[440,308],[495,295],[540,282],[575,262],[605,240],[628,215],[650,196],[675,184],[705,177],[735,177],[765,182],[788,188],[802,192]],
  V:[[285,428],[345,478],[410,522],[470,533],[530,546],[590,543],[645,520],[695,493],[735,462],[760,410],[766,365],[768,325],[774,295],[783,270],[793,250],[801,236]],
  cor:({x,y,k,t,r})=>{
    if(k>9.4){if(x>666&&x<801&&t>.74&&Math.abs(y-188-.04*(x-738))<7)return[c(0xb28d68),c(0xc7a47e)];if(y<192||t<.7)return[c(0x73563f),DORSOP];if(y<205&&x>700)return[FACE,GARG];if(t>1.9)return GARG;return[mix(FACE,DORSO,r*.5),FACE];}
    if(t<1.3)return[mix(DORSO,c(0x6d4d34),r),DORSOP];
    if(k<2.8||k<6.9&&t<1.93)return[mix(c(0x996033),BARRIGA,r*.53),c(0xba7944)];
    return[mix(BARRIGA,GARG,sm(6,9,k)*.7),BARRIGAP];},
  olho:{p:[739,208],r:.225,pele:0x8a7056},
  bico:{cima:[803,193],boca:[790,222],baixo:[803,234],ponta:[887,221],w:.64,altura:1.16,curva:2.25,gonis:1.6,fina:1.6,cor:(x,h,sup)=>sup?mix(c(0x4a3a30),c(0x6a5546),h*.4):mix(c(0xd0a070),c(0x7a6250),x),narina:{r:.06}},
  asa:{punho:[690,432],ponta:[300,388],maior:listra,media:listra,menor:0x84603f,forro:0xc0a080,maiorP:0x8a6444},
  cauda:{base:[315,405],ponta:[119,304],larg:.78,fechada:1.05,perfil:m=>1-.13*m*m},
  perna:{cor:[c(0x8a5e50),c(0xb58878)],calcao:0xb88a64,unha:0x5a443a,grosso:.95},
  pintas:{primaria:barras(0x5c4230,0x6b4e38,0xa67c58,13),secundaria:barras(0x64472f,0x73543a,0xa87e5a,13),terciaria:barras(0x6e4f36,0x7d5b40,0x4c3524,12,.4),retriz:barras(0x7a5638,0x875f40,0x3a281c,15,.36),coberta:rampa(.8,.25)},
  ficha:{comprimento:'cerca de 12 cm',peso:'cerca de 11 g',asa:'51 mm',bico:'16 mm',cauda:'41 mm',tarso:'20 mm'}
});
