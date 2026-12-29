// Brotogeris tirica, adulto. Contorno traçado em foto CC BY do iNaturalist; medidas do AVONET.
import {molde,c,sm,mix,H,li,lisa,orla,barras,rampa} from '../gerador/molde.mjs';
const VERDE=c(0x6d9c44),VERDEP=c(0x82ae54),DORSO=c(0x5a8540),DORSOP=c(0x6c964c),PEITO=c(0x9cb858),PEITOP=c(0xb0c86a),COROA=c(0x76a84c),AZUL=c(0x4fa060);
let m=0;
export default molde({
  chave:'periquito-verde',nome:'Periquito-verde',cientifico:'Brotogeris tirica',semente:73,jeito:'psita',px:16.5,pe:[292,290],
  medidas:{asa:113.4,sec:73.6,cauda:106.3,tarso:11.9,bicoLarg:9.1,bicoAlt:15.2},gordo:.90,testa:.92,
  D:[[178,265],[188,250],[200,232],[212,214],[226,197],[241,183],[257,170],[272,158],[285,147],[297,139],[309,132],[322,129],[335,130],[346,135],[354,142],[359,150]],
  V:[[196,300],[215,295],[235,288],[258,280],[282,270],[302,256],[318,238],[328,220],[335,205],[340,193],[344,184],[348,177],[351,172],[353,169],[354,166],[355,163]],
  cor:({x,y,k,t,r})=>{
    if(k>9)return t<1.1?[mix(COROA,AZUL,sm(326,312,x)*sm(.9,.4,t)*.5),c(0x8cb85c)]:[mix(VERDE,PEITO,.4),PEITOP];
    if(t<1.3)return[mix(DORSO,c(0x527a3a),r),DORSOP];
    return[mix(PEITO,VERDE,sm(5,2.5,k)*.6),mix(PEITOP,VERDEP,sm(5,2.5,k)*.6)];},
  olho:{p:[345,146],r:.33,anel:1.45,pele:0xcfcac0,borda:0x5a5650,iris:[0x2a1a12,0x4a3020],palpebra:0x9ab080},
  bico:{cima:[356,149],boca:[354,161],baixo:[354,174],ponta:[365.5,177],w:.74,curva:3.0,gonis:.8,fenda:.9,gancho:.62,inf:.72,retorno:.14,quina:.85,fina:3,cor:(x,h)=>mix(c(0xe0a08c),c(0xc98a78),h*.5+.2*x),dentro:0xc07a6a,narina:{s:.24,v:1.15}},
  asa:{punho:[330,212],ponta:[158,292],maior:0x5c8f42,media:0x669244,menor:()=>mix(c(0x5f9a34),c(0x86823a),H(++m,2)*.8),forro:0x7ab870,maiorP:0x3f7fae},
  cauda:{base:[188,288],ponta:[55,386],larg:1.35,perfil:m=>1-.52*m**.8,fechada:.6},
  perna:{cor:[c(0xc08a7c),c(0xe0b0a0)],calcao:0x86bc3c,unha:0x5a463e,zigo:true,dedos:1.35,grosso:1.5,incl:55,poleiro:.62,x:.55},
  mov:{hz:9},
  pintas:{primaria:(q,x,rel,l,n)=>l>0?mix([.13,.17,.13],[.18,.23,.16],n):mix(mix([.12,.36,.50],[.16,.44,.58],n),[.24,.52,.22],sm(.55,.9,x)*.8),secundaria:orla(0x2f6a34,0x3a7a38,0x2f7fa0,.3),terciaria:orla(0x46862c,0x529434,0x66a63c,.3),retriz:(q,x,rel,l,n)=>mix(mix([.24,.50,.22],[.29,.57,.25],n),[.20,.47,.60],sm(.35,.95,x)*.75),coberta:rampa(.78,.1)},
  ficha:{comprimento:'cerca de 23 cm',peso:'cerca de 63 g',asa:'113 mm',bico:'22 mm',cauda:'106 mm',tarso:'12 mm'}
});
