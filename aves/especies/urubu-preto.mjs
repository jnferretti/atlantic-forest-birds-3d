// Coragyps atratus, adulto. Contorno traçado em foto CC BY do iNaturalist; medidas do AVONET.
import {molde,c,sm,mix,H,li,lisa,orla,barras,rampa} from '../gerador/molde.mjs';
const PRETO=c(0x161719),PONTA=c(0x26272a),MARROM=c(0x262527),PELE=c(0x414448),PELE2=c(0x85878b);
export default molde({
  chave:'urubu-preto',queixo:0,nome:'Urubu-preto',cientifico:'Coragyps atratus',semente:43,chao:true,jeito:'urubu',px:12,pe:[322,880],pena:.62,
  medidas:{asa:410,sec:320,cauda:180,tarso:76.1,bicoLarg:14.8,bicoAlt:16.1},
  D:[[125,745],[150,690],[180,632],[215,578],[250,540],[280,508],[300,485],[315,468],[326,448],[338,418],[346,385],[349,350],[355,318],[378,298],[408,293],[435,305]],
  V:[[165,850],[215,835],[265,812],[315,780],[365,745],[410,700],[436,645],[448,590],[440,550],[418,512],[420,455],[428,400],[428,382],[434,368],[440,358],[445,352]],
  gordo:.80,testa:.72,cabeca:{eixo:[392,380],ang:28,de:9.4,ate:12},
  cor:({x,y,k,r,r2})=>{
    // cabeça e alto do pescoço sem pena
    if(k>10.6+.3*(r-.5))return{cor:mix(PELE,PELE2,(.5+.18*Math.sin(.85*y+.32*x+2*r)+.26*(r2-.5))),L:0};
    if(k>9.4)return{cor:mix(c(0x15171b),c(0x22252a),r),L:1.7,W:1.6};
    return r2>.8?[MARROM,PONTA]:[PRETO,PONTA];},
  olho:{p:[412,326],r:.52,pele:0x4a4340,palpebra:0x5a524e,borda:0x1a1716,iris:[0x1a100a,0x3a2416]},
  bico:{cima:[438,322],boca:[428,342],baixo:[438,350],ponta:[470,372],w:.72,altura:1.26,curva:4.1,gonis:1.2,fenda:1.3,fina:2.4,gancho:.23,retorno:.08,inf:.86,cor:(x,h,sup)=>mix(c(0x3a3634),c(0x767471),sm(.45,.8,x)),dentro:0x8a5a54,narina:{s:.40,v:.75,r:.27}},
  asa:{externas:5,punho:[430,600],ponta:[85,850],maior:0x353232,media:0x373434,menor:0x3a3636,forro:0x2a2828,largP:.115},
  cauda:{base:[165,790],ponta:[60,925],larg:4.0,perfil:m=>1-.02*m*m},
  perna:{cor:[c(0x6e6a64),c(0xa8a298)],calcao:0x161515,unha:0x1c1a19,dedos:.88,grosso:1.05,incl:10,coxa:.9,penas:.35},
  mov:{incl:54,cab:-31,pescoco:24,cauda:1},recolhe:[45,9,54],
  anda:{dur:.95,larg:12.6,joelho:1.2},densidade:1.08,claro:.7,
  pintas:{primaria:orla(0x17181a,0x232427,0x313235,.11),primariaFora:(q,x,rel,l,n)=>mix(mix([.15,.143,.14],[.20,.19,.185],n),[.80,.78,.74],sm(.1,.28,x)*sm(.85,.67,x)*.9),secundaria:orla(0x282626,0x343131,0x46413f,.14),terciaria:orla(0x2b2928,0x383534,0x4a4542,.16),retriz:orla(0x262424,0x32302f,0x444040,.14),coberta:rampa(.7,.35)},
  ficha:{comprimento:'56 a 74 cm',peso:'cerca de 1,9 kg',asa:'41 cm',bico:'6 cm',cauda:'18 cm',tarso:'7,6 cm'}
});
