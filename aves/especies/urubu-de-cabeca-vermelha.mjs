// Adulto. Perfil, medidas e movimentos estimados.
import {molde,c,mix,sm,orla,rampa} from '../gerador/molde.mjs';
const vinho=c(0x622f38),rubro=c(0xbf5e56),nuca=c(0xc69377);
export default molde({
  chave:'urubu-de-cabeca-vermelha',nome:'Urubu-de-cabeça-vermelha',cientifico:'Cathartes aura',
  semente:517,chao:true,jeito:'urubu',px:12,pe:[371,835],pena:.65,
  medidas:{asa:495,sec:364,cauda:257,tarso:65,bicoLarg:15,bicoAlt:18},
  D:[[126,702],[145,651],[170,604],[198,562],[231,519],[268,482],[307,456],[344,438],[380,426],[410,411],[433,392],[450,364],[473,337],[506,333],[537,341],[558,358]],
  V:[[172,786],[232,775],[293,754],[354,724],[408,682],[451,636],[490,598],[507,550],[514,507],[511,473],[507,451],[514,430],[531,419],[545,406],[553,396],[558,386]],
  gordo:.74,testa:.83,queixo:.25,cabeca:{eixo:[487,409],ang:20,de:9.7,ate:12.5},
  cor:({k,t,x,y,r,r2})=>{
    if(k>10.45+.36*r){
      const pele=mix(vinho,rubro,.31+.33*r+.27*Math.sin(.49*y+.19*x+1.4*r2));
      return {cor:mix(pele,nuca,sm(495,459,x)*sm(434,376,y)*.85),L:0};}
    if(k>8.8)return {cor:0x181518,ponta:0x373232,L:1.84+.38*r,W:1.43,lift:.29};
    return t<1.32?[mix(c(0x302a28),c(0x413630),r),0x53463d]:[0x211f20,0x342f2c];},
  olho:{p:[521,368],r:.75,fundo:.48,anel:1.29,pele:0xa35955,palpebra:0xe7b298,borda:0x562724,iris:[0x21130d,0x543021]},
  bico:{cima:[558,359],boca:[549,375],baixo:[558,387],ponta:[613,410],w:.71,altura:1.27,curva:3.7,gonis:1.24,fenda:1.35,fina:2.55,gancho:.2,retorno:.075,inf:.82,
    cor:(x,h)=>mix(c(0xa45749),mix(c(0xcbb89d),c(0xf2e2c6),h),sm(.22,.48,x)),dentro:0x974a42,narina:{s:.4,v:.84,r:.39}},
  asa:{externas:6,punho:[454,553],ponta:[-120,774],recuo:.18,abre:.21,maior:0x443831,media:0x493e37,menor:0x3c322e,forro:0x252324,largP:.119},
  cauda:{base:[204,675],ponta:[-100,764],larg:4.95,perfil:m=>1-.115*m*m,fechada:1.05},
  perna:{cor:[0x917c73,0xc3b3a9],calcao:0x292526,unha:0x302827,dedos:1.04,grosso:1.22,incl:15,coxa:.98,penas:.4},
  mov:{incl:49,cab:-32,pescoco:20,cauda:-30,hz:2.45,amp:32,meio:14,flaps:2,ciclos:9,leque:3.4},recolhe:[48,10,56],
  canto:{dur:2.1,s:[[.24,.94,.92],[1.14,1.76,.74]]},
  anda:{dur:.88,larg:11,joelho:1.1,balanco:1.3},claro:.75,
  pintas:{primaria:orla(0x343231,0x494846,0x686461,.17),primariaFora:orla(0x464344,0x747170,0x2e2b2b,.22,{ponta:.18}),secundaria:orla(0x645f5d,0x85817e,0x453e3b,.18),terciaria:orla(0x393332,0x48403c,0x655749,.16),retriz:orla(0x302c2d,0x413e3c,0x595653,.13),coberta:rampa(.64,.24)},
  ficha:{comprimento:'cerca de 72 cm',peso:'cerca de 1,5 kg',asa:'495 mm',bico:'49 mm',cauda:'257 mm',tarso:'65 mm'}
});
