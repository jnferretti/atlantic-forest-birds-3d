// Ramphodon naevius, macho adulto. Perfil desenhado e medidas estimadas.
import {molde,c,s,mix,sm,orla,rampa} from '../gerador/molde.mjs';

const ave=molde({
  chave:'beija-flor-rajado',nome:'Beija-flor-rajado',cientifico:'Ramphodon naevius',
  semente:271,px:80,pe:[493,475],pena:.66,escapular:.48,peitoral:.37,tremido:.045,
  medidas:{asa:72,sec:32,cauda:51,tarso:6,bicoLarg:2.7,bicoAlt:2.8},
  D:[[303,427],[318,383],[339,339],[366,296],[393,254],[420,219],[445,189],[471,160],[499,128],[525,96],[551,72],[582,58],[612,55],[640,60],[662,70],[682,84]],
  V:[[348,462],[393,467],[443,465],[488,451],[532,428],[567,391],[593,346],[610,298],[617,253],[622,214],[633,181],[643,156],[654,139],[666,124],[675,115],[682,107]],
  cor:({k,t,x,y,r})=>{
    if(k>8.1){
      const linha=107-.27*(x-628);
      if(t<.76||y<linha-28)return [0x413725,0x786140];
      if(y<linha-16)return 0xb7976d;
      if(y<linha+14-.002*(x-625)**2)return [0x1e1816,0x34231b];
      if(y<linha+24&&t<2.03)return 0xcaa572;
      if(t>1.86&&k>8.35)return [0xad5321,0xf59b40];
    }
    if(t<1.47)return {cor:mix(c(0x393c29),c(0x535334),r),ponta:0x777343,cel:'corpo2'};
    const faixa=Math.cos(28*t+.39*k+.91*r);
    return {cor:faixa>.04?0x32221a:0xb3a07a,ponta:faixa>.04?0x593b26:0xdfd4b3,W:.72,L:1.16};
  },
  olho:{p:[625,107],r:.206,pupila:.74,pele:0x39281e},
  bico:{cima:[682,84],boca:[671,99],baixo:[682,107],ponta:[928,22],fina:3.7,fio:.58,
    curva:1.29,gonis:1.12,fenda:1.31,gancho:.009,inf:.978,narina:{r:.029},
    cor:(u,h,sup)=>sup?mix(c(0x141316),c(0x393333),h*.6):mix(c(0xffa332),c(0x211c1a),sm(.66,.95,u))},
  asa:{punho:[536,207],ponta:[142,640],recuo:.08,largP:.069,sec:3,maior:0x523d2e,media:0x675131,menor:0x796337,forro:0x564435},
  cauda:{n:10,base:[337,434],ponta:[163,804],larg:.86,fechada:1.15,perfil:m=>1-.18*m*m},
  perna:{calcao:0xcaa476,cor:[0x37302b,0x776155],poleiro:.21,dedos:1.32,grosso:.69,garra:1.21},
  pintas:{primaria:orla(0x211c21,0x423436,0x665143,.055),secundaria:orla(0x30262a,0x483538,0x86654a,.09),
    terciaria:orla(0x382b24,0x584432,0x957549,.12),coberta:rampa(.48,.12),
    retriz:(q,u,rel,l,n)=>mix(mix(s(0x281c1c),s(0x553222),n),s(0xe6bf87),sm(.94,.97,u+.035*rel+(l<0?.065:0)))},
  mov:{hz:31,amp:64,meio:5,incl:26,cab:-24,cauda:9,leque:1.6},
  ficha:{comprimento:'cerca de 15 cm',peso:'cerca de 8 g',asa:'72 mm',bico:'32 mm',cauda:'51 mm',tarso:'6 mm'}
});
ave.asa.primarias.forEach((p,i)=>p[1]=[.52,.59,.66,.73,.8,.86,.92,.97,1,.99][i]);
export default ave;
