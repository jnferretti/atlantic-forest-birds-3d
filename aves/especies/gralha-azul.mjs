// Cyanocorax caeruleus, adulto. Contorno traçado em foto CC BY do iNaturalist; medidas do AVONET.
import {molde,c,sm,mix,H,li,lisa,orla,barras,rampa} from '../gerador/molde.mjs';
const AZUL=c(0x476598),AZULP=c(0x6082b0),VENTRE=c(0x39577e),VENTREP=c(0x56779c),PRETO=c(0x10131a),PRETOP=c(0x222631);
export default molde({
  chave:'gralha-azul',nome:'Gralha-azul',cientifico:'Cyanocorax caeruleus',semente:79,jeito:'corvo',px:24.5,pe:[565,590],pena:.88,
  medidas:{asa:195.7,sec:169.8,cauda:163.5,tarso:50.5,bicoLarg:13.5,bicoAlt:15.5},
  D:[[325,420],[365,370],[405,330],[445,295],[485,262],[530,232],[575,210],[620,198],[655,182],[685,165],[715,158],[750,158],[782,164],[812,178],[838,200],[850,228]],
  V:[[375,512],[420,492],[465,485],[515,478],[565,465],[615,440],[660,410],[697,375],[725,355],[750,340],[768,322],[780,305],[792,296],[803,291],[808,285],[812,280]],
  cabeca:{eixo:[735,250],ang:38,de:7.6,ate:11.4},
  cor:({x,y,k,t,r})=>{
    // capuz preto até o alto do peito; a nuca já é azul
    const lim=li([[150,728],[215,734],[260,724],[320,706],[380,690]])(y);
    if(x>lim)return[PRETO,PRETOP];
    if(t<1.35)return[mix(AZUL,c(0x3b5ca6),r),AZULP];return[mix(VENTRE,c(0x385592),r),VENTREP];},
  olho:{p:[812,215],r:.64,pupila:.56,anel:1.18,palpebra:0x39404b,iris:[0x342017,0x5a3721]},
  bico:{cima:[848,250],boca:[822,268],baixo:[810,290],ponta:[891,340],w:.67,altura:1.21,fina:2.25,curva:1.95,gonis:1.6,fenda:1.3,gancho:.01,cor:(x,h)=>mix(c(0x141416),c(0x34353b),h*.45)},
  asa:{punho:[712,325],ponta:[262,505],maior:0x426594,media:0x4d71a5,menor:0x446591,forro:0x3a4a78,maiorP:0x344d7e},
  cauda:{base:[352,478],ponta:[170,772],perfil:m=>1-.12*m*m},
  perna:{cor:[c(0x141417),c(0x303138)],calcao:0x2a4a9a,unha:0x101012},
  // Tufo frontal preso ao crânio. As duas fileiras se abrem ao lado do cúlmen.
  crista:true,tufo:true,cerdas:Array.from({length:18},(_,i)=>[8.64+i%6*.26,17.68-i%6*.22,.08+Math.floor(i/6)*.24,-.45+i%6*.12,1,.08,1.54+.18*(i%6)+.25*H(i,3),.28]),
  mov:{cauda:6},
  pintas:{primaria:orla(0x15171f,0x20232e,0x3e608e,.3),secundaria:orla(0x1c2440,0x263256,0x426694,.55),terciaria:orla(0x2a4794,0x3354a8,0x5277a2,.5),retriz:orla(0x243859,0x2a446e,0x415b7d,.5),coberta:rampa(.72,.2)},
  ficha:{comprimento:'cerca de 39 cm',peso:'cerca de 272 g',asa:'19,6 cm',bico:'4,3 cm',cauda:'16,4 cm',tarso:'5,1 cm'}
});
