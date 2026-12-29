// Coragyps atratus, adulto. Contorno traçado em foto CC BY do iNaturalist; medidas do AVONET.
import {molde,c,sm,mix,H,li,lisa,orla,barras,rampa} from '../gerador/molde.mjs';
const PRETO=c(0x161719),PONTA=c(0x26272a),MARROM=c(0x262527),PELE=c(0x414448),PELE2=c(0x85878b);
export default molde({
  chave:'urubu-preto',queixo:0,nome:'Urubu-preto',cientifico:'Coragyps atratus',semente:43,chao:true,jeito:'urubu',px:12,pe:[322,880],pena:.62,
  medidas:{asa:410,sec:320,cauda:180,tarso:76.1,bicoLarg:14.8,bicoAlt:16.1},
  D:[[125,745],[150,690],[180,632],[211,590],[243,556],[276,528],[310,505],[344,490],[376,482],[406,477],[433,468],[457,447],[475,423],[505,403],[542,400],[567,414]],
  V:[[165,850],[215,835],[265,812],[315,780],[365,745],[410,700],[453,646],[473,601],[482,573],[493,550],[511,529],[532,511],[546,496],[556,483],[561,471],[568,462]],
  escapular:.52,gordo:.82,testa:.79,cabeca:{eixo:[521,483],ang:18,de:9.4,ate:12},
  cor:({x,y,k,r,r2})=>{
    // cabeça e alto do pescoço sem pena
    if(k>10.15+.3*(r-.5))return{cor:mix(PELE,PELE2,(.38+.24*Math.sin(.54*y+.18*x+1.1*r)+.3*(r2-.5))),L:0};
    if(k>8.3)return{cor:mix(c(0x11131b),c(0x282e35),r),ponta:0x302e33,L:1.32+.28*r,W:1.23,lift:.18};
    return r2>.8?[MARROM,PONTA]:[PRETO,PONTA];},
  olho:{p:[537,436],r:.78,fundo:.47,livre:1.24,pele:0x4a4340,palpebra:0x5a524e,borda:0x1a1716,iris:[0x1a100a,0x3a2416]},
  bico:{cima:[565,423],boca:[555,443],baixo:[559,453],ponta:[631,481],w:.81,altura:1.45,curva:3.6,gonis:1.6,fenda:1.45,fina:2.6,gancho:.16,retorno:.045,inf:.82,cor:(x,h,sup)=>mix(c(0x3a3634),c(0xd4ccc1),sm(.45,.8,x)),dentro:0x8a5a54,narina:{s:.40,v:.75,r:.27}},
  asa:{externas:5,punho:[437,577],ponta:[67,814],maior:0x353232,media:0x373434,menor:0x3a3636,forro:0x2a2828,largP:.115},
  cauda:{base:[165,790],ponta:[60,925],larg:4.0,perfil:m=>1-.02*m*m},
  perna:{cor:[c(0x6e6a64),c(0xa8a298)],calcao:0x161515,unha:0x1c1a19,dedos:.88,grosso:1.05,incl:10,coxa:.9,penas:.35},
  mov:{incl:54,cab:-31,pescoco:24,cauda:1},recolhe:[45,9,54],
  anda:{dur:.95,larg:12.6,joelho:1.2},densidade:1.08,claro:.7,
  pintas:{primaria:orla(0x17181a,0x232427,0x313235,.11),primariaFora:(q,x,rel,l,n)=>mix(mix([.15,.143,.14],[.20,.19,.185],n),[.80,.78,.74],sm(.1,.28,x)*sm(.85,.67,x)*.9),secundaria:orla(0x282626,0x343131,0x46413f,.14),terciaria:orla(0x2b2928,0x383534,0x4a4542,.16),retriz:orla(0x262424,0x32302f,0x444040,.14),coberta:rampa(.7,.35)},
  ficha:{comprimento:'56 a 74 cm',peso:'cerca de 1,9 kg',asa:'41 cm',bico:'6 cm',cauda:'18 cm',tarso:'7,6 cm'}
});
