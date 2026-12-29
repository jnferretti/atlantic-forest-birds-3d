// Coereba flaveola, adulto. Contorno traçado em foto CC BY do iNaturalist; medidas do AVONET.
import {molde,c,sm,mix,H,li,lisa,orla,barras,rampa} from '../gerador/molde.mjs';
const DORSO=c(0x25272a),DORSOP=c(0x35383b),SOBRANC=c(0xf4f2ec),GARG=c(0xb4b4b8),GARGP=c(0xc6c6ca),AMAR=c(0xffd21a),AMARP=c(0xffdd44),CLARO=c(0xe4d6b8);
export default molde({
  chave:'cambacica',nome:'Cambacica',cientifico:'Coereba flaveola',semente:67,peitoral:.48,escapular:.68,px:78,pe:[545,505],
  medidas:{asa:54.6,sec:45.9,cauda:34.1,tarso:16.9,bicoLarg:3.6,bicoAlt:3.9},
  D:[[285,250],[330,222],[380,203],[430,188],[480,172],[530,156],[580,149],[625,148],[655,138],[680,124],[708,118],[740,119],[770,127],[798,140],[820,158],[834,178]],
  V:[[270,300],[325,335],[375,380],[430,398],[490,408],[550,410],[610,402],[665,382],[710,350],[740,312],[757,285],[772,262],[790,242],[808,226],[822,216],[830,210]],
  cor:({x,y,k,t,r})=>{
    const mask=li([[690,226],[745,214],[790,200],[835,196]])(x),so=li([[690,150],[720,146],[760,140],[800,150],[832,172]])(x);
    if(k>8.6&&x>692){
      if(y<so-13||t<.62)return[DORSO,mix(DORSO,DORSOP,.4)];
      if(y<so+13)return SOBRANC;
      if(y<mask)return[DORSO,DORSO];
      const f=li([[690,226],[740,232],[755,262],[765,300]])(x);return y>f&&x<752?[AMAR,AMARP]:[GARG,GARGP];}
    if(t<1.56)return k<1.6?[c(0x6a5c30),c(0x7a6a38)]:[mix(DORSO,c(0x202225),r),DORSOP];
    const f=sm(4.4,2.4,k+(r-.5));return[mix(AMAR,CLARO,f*.85),mix(AMARP,CLARO,f*.7)];},
  olho:{p:[806,172],r:.235,pupila:.64},
  bico:{cima:[836,183],boca:[824,203],baixo:[832,212],ponta:[924,258],w:.54,curva:2.35,gonis:2.1,fenda:2.25,fina:1.2,cor:(x,h)=>mix(c(0x17171a),c(0x33343a),h*.4),narina:{r:.05}},
  asa:{punho:[700,275],ponta:[215,262],maior:0x353638,media:0x353639,menor:0x2b2c2e,forro:0x777879,base:0x313337,maiorP:r=>r.r>=3&&r.r<=6?c(0xf4f3ed):c(0x313337)},
  cauda:{base:[300,275],ponta:[82,293],perfil:m=>1-.05*m*m},
  perna:{cor:[c(0x3a3a3e),c(0x62636a)],calcao:0xd8cba0,grosso:.95},
  pintas:{primaria:(q,x,rel,l,n)=>{const m=mix(mix([.17,.15,.14],[.23,.20,.18],n),[.96,.95,.92],sm(.43,.36,x)*(l<0?1:.5));return l<0?mix(m,[.62,.58,.52],sm(.84,.95,rel)*.7):m;},secundaria:orla(0x2e2824,0x3a322d,0x8a8068,.10),terciaria:orla(0x322b27,0x3e3530,0x8a8070,.12),
    retriz:(q,x,rel,l,n)=>mix(mix([.17,.15,.14],[.22,.19,.17],n),[.95,.94,.90],sm(.90,.95,x)*(l>0?1:.6)),coberta:rampa(.7)},
  ficha:{comprimento:'cerca de 11 cm',peso:'cerca de 10 g',asa:'55 mm',bico:'13 mm',cauda:'34 mm',tarso:'17 mm'}
});
