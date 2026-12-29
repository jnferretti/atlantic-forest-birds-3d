// Passer domesticus, macho adulto. Contorno traçado em foto CC0 do iNaturalist; medidas do AVONET.
import {molde,c,sm,mix,H,li,lisa,orla,barras,rampa} from '../gerador/molde.mjs';
const COROA=c(0x939496),CAST=c(0x7c3f22),CASTP=c(0x855438),PRETO=c(0x0f1014),FACE=c(0xd6d2c8),DORSO=c(0x9a6a42),DORSOP=c(0xb58a5c),RISCO=c(0x2c2018),VENTRE=c(0xcac8c2),VENTREP=c(0xdcd8cd),URO=c(0x8d857a);
let m=0;
export default molde({
  chave:'pardal',nome:'Pardal',cientifico:'Passer domesticus',semente:113,chao:true,px:53,pe:[605,592],ruidoPerfil:.12,tremido:.04,
  medidas:{asa:74.9,sec:56,cauda:57.2,tarso:17.9,bicoLarg:6.3,bicoAlt:7.4},
  D:[[330,407],[375,395],[415,380],[455,360],[500,330],[540,303],[575,288],[603,275],[618,252],[635,230],[655,208],[682,190],[715,181],[750,181],[780,187],[800,196]],
  V:[[345,475],[400,500],[450,512],[505,518],[560,520],[615,515],[665,500],[710,475],[748,440],[772,395],[780,345],[782,310],[788,288],[796,270],[805,256],[812,246]],
  cor:({x,y,k,t,r,r2})=>{
    if(k>8.2){
      if(t<.89&&x>647)return[COROA,c(0xafaead)];
      const faixa=213+.17*(x-767);
      if(x>720&&Math.abs(y-faixa)<11+.08*(x-720)&&t<2.07)return PRETO;
      // Babador curto, com margens mescladas às penas cinza do peito.
      const limite=2.64-.18*sm(9,11,k)+.05*r;
      if(k>9.4+.35*r&&t>limite)return PRETO;
      if(k>8.38+.58*r&&t>limite-.06)return r2>.24?[PRETO,c(0x5b5956)]:VENTRE;
      if(y>222+.22*(730-x)&&y<307&&x>662&&t>1.05)return [FACE,c(0xe9e8e2)];
      if(y<292&&t<1.85)return[mix(CAST,c(0x6e361c),r),CASTP];
    }
    if(t<1.28){if(k<3.2)return[URO,c(0xa39a8c)];return r2>.5?[RISCO,DORSOP]:[DORSO,DORSOP];}
    return[mix(VENTRE,c(0xc1bdb1),r),VENTREP];},
  olho:{p:[767,211],r:.268,fundo:.48,pupila:.61,iris:[0x432815,0x785c40],pele:0x63564d},
  bico:{cima:[801,199],boca:[790,227],baixo:[808,246],ponta:[859,218],w:.56,curva:1.6,gonis:1.4,fina:1.5,cor:(x,h)=>mix(c(0x17161a),c(0x36353b),h*.4)},
  asa:{punho:[752,408],ponta:[368,505],maior:0xa68666,media:0xf4f0e8,menor:()=>mix(c(0x7c3f22),c(0x855438),H(++m,2)),forro:0xc0b8aa,maiorP:0x6e5a48},
  cauda:{base:[348,440],ponta:[110,495],larg:1.02,fechada:1.16,telha:.41,perfil:m=>.97+.03*m*m},
  perna:{cor:[c(0xa8806a),c(0xcfa68e)],calcao:0xa8a094,unha:0x4a3c34,incl:20},anda:{pula:true},escapular:.6,
  pintas:{primaria:orla(0x3a2f27,0x483b31,0xb08a5e,.16),secundaria:orla(0x33291f,0x44372b,0xb98350,.36),terciaria:orla(0x2b211a,0x3b2f25,0xc89460,.36,{ponta:.04}),retriz:orla(0x443930,0x52463b,0x9a876e,.18),coberta:(q,x,rel,l,n)=>mix([.34+.06*n,.25+.05*n,.19+.04*n],[1,1,1],Math.max(sm(.60,.74,x),sm(.62,.86,rel)*.75))},
  ficha:{comprimento:'cerca de 15 cm',peso:'cerca de 27 g',asa:'75 mm',bico:'14 mm',cauda:'57 mm',tarso:'18 mm'}
});
