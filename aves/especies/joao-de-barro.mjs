// Furnarius rufus, adulto. Contorno traçado em foto CC BY do iNaturalist; medidas do AVONET.
import {molde,c,sm,mix,H,li,lisa,orla,barras,rampa} from '../gerador/molde.mjs';
const DORSO=c(0xa06a3e),DORSOP=c(0xb47a4a),CABECA=c(0x936a46),CABECAP=c(0xa67c54),PEITO=c(0xe2bf98),PEITOP=c(0xefd2ac),GARG=c(0xf2ece0),RUFO=c(0xb05e26);
export default molde({
  chave:'joao-de-barro',nome:'João-de-barro',cientifico:'Furnarius rufus',semente:101,densidade:.95,gordo:.79,peitoral:.55,escapular:.65,chao:true,px:50,pe:[560,805],
  medidas:{asa:95.8,sec:80.3,cauda:67.4,tarso:30.9,bicoLarg:3.9,bicoAlt:4.8},
  D:[[285,545],[315,492],[348,440],[382,390],[420,345],[460,305],[505,278],[550,260],[565,235],[580,205],[602,175],[635,150],[672,138],[712,137],[750,147],[780,165]],
  V:[[265,615],[330,605],[395,598],[450,618],[510,620],[570,608],[624,574],[670,528],[704,470],[731,412],[748,354],[758,304],[772,282],[768,258],[775,232],[782,205]],
  cor:({x,y,k,t,r})=>{
    if(k>9&&t>1.75){
      const mancha=sm(9.65,11.5,k+.32*r)*sm(1.86,2.63,t+.08*r);
      return [mix(PEITO,GARG,mancha),mix(PEITOP,c(0xfaf6ec),mancha)];
    }
    if(k>8.8&&t<1.75){if(t>.76&&y<li([[620,196],[700,182],[780,178]])(x)+4&&y>li([[620,184],[700,166],[780,166]])(x))return[c(0xe2c197),c(0xeed0a9)];return[mix(CABECA,c(0x86603f),r),CABECAP];}
    if(t<1.47-.12*sm(6,8,k)){if(k<2)return[RUFO,c(0xc26c30)];return[mix(DORSO,c(0x946038),r),DORSOP];}
    if(k<2)return[c(0xe8d2b0),c(0xf2e2c6)];
    return[mix(PEITO,c(0xddb78a),r),PEITOP];},
  olho:{p:[707,201],r:.30,iris:[0x5a2a18,0x7c4026],pele:0xb08a62},
  bico:{cima:[783,168],boca:[778,192],baixo:[784,204],ponta:[883,173],w:.65,altura:1.17,curva:2.4,gonis:1.4,fenda:2.2,fina:1.58,sobe:.03,cor:(x,h,sup)=>sup?mix(c(0x4a413b),c(0x6b615a),h*.4):mix(c(0xc9a894),c(0x6a5c52),x),narina:{r:.06}},
  asa:{punho:[648,430],ponta:[285,575],maior:0xa8683a,media:0xa56a40,menor:0xa06c44,forro:0xd8a878,maiorP:0x7c5234},
  cauda:{base:[334,561],ponta:[63,699],larg:1.28,fechada:1.58,telha:.48,perfil:m=>1-.085*m*m},
  perna:{cor:[c(0x5c5a5a),c(0x8a8785)],calcao:0xe2bf98,unha:0x3a3634,grosso:1.1,incl:20},anda:{},
  pintas:{primaria:(q,x,rel,l,n)=>mix(mix([.33,.24,.18],[.40,.30,.22],n),[.76,.50,.30],sm(.42,.30,x)*.8+(l<0?sm(.8,.94,rel)*.5:0)),secundaria:orla(0x6a4630,0x7a5238,0xb0703e,.36),terciaria:orla(0x8a5c38,0x9a6840,0xb27446,.3),retriz:orla(0x924a24,0xb9602b,0xd67f41,.18),coberta:rampa(.76,.12)},
  ficha:{comprimento:'cerca de 19 cm',peso:'cerca de 46 g',asa:'96 mm',bico:'23 mm',cauda:'67 mm',tarso:'31 mm'}
});
