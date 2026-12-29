// Zonotrichia capensis, adulto. Contorno traçado em foto CC BY do iNaturalist; medidas do AVONET.
import {molde,c,sm,mix,H,li,lisa,orla,barras,rampa} from '../gerador/molde.mjs';
const CINZA=c(0xb2b0b0),PRETO=c(0x17140f),FERR=c(0xb05a30),FERRP=c(0xc27042),DORSO=c(0x9a7350),DORSOP=c(0xb58c62),RISCO=c(0x2e2219),BRANCO=c(0xf3f0ea),PEITO=c(0xc9c3bd),VENTRE=c(0xe0d8cc),FLANCO=c(0xb39a7c);
let m=0;
export default molde({
  chave:'tico-tico',nome:'Tico-tico',cientifico:'Zonotrichia capensis',semente:89,densidade:.60,dens1:.94,desenho:(k,t)=>k>7.2,padraoContinuo:k=>k>6.6,tremido:.012,ruidoPerfil:.04,chao:true,px:54,pe:[655,625],
  medidas:{asa:63.9,sec:56.8,cauda:59.4,tarso:23.8,bicoLarg:5.3,bicoAlt:6.5},
  D:[[392,438],[430,412],[470,385],[510,355],[550,325],[590,298],[630,275],[665,255],[688,235],[700,212],[708,185],[716,154],[736,131],[770,139],[808,158],[843,180]],
  V:[[395,470],[450,482],[505,500],[560,525],[620,543],[680,538],[735,515],[785,478],[825,430],[848,375],[850,325],[848,295],[850,275],[854,258],[856,244],[856,234]],
  cor:({x,y,k,t,r,r2})=>{
    const colar=li([[680,238],[715,262],[755,284],[800,296],[830,300]])(x);
    if(y<colar&&(k>8.1||x>687&&y<252)){
      // listras do alto: cinza no meio, preta dos lados, cinza sobre o olho, preta atrás do olho
      const s1=li([[712,142],[760,152],[810,172],[840,190]])(x);
      if(t<.36)return {cor:CINZA,ponta:c(0xc4c2c2),L:1+.62*sm(10.7,12.2,k)*sm(13.4,12.4,k),lift:.14};
      if(t<.99&&y<s1+6)return PRETO;
      const s2=li([[690,240],[720,222],[750,210],[790,206],[815,205]])(x),s3=li([[690,250],[730,262],[770,252],[800,238],[820,225]])(x);
      const faixaOlho=sm(850,811,x)*sm(684,715,x);
      const bigode=sm(707,733,x)*sm(842,807,x);
      if(Math.abs(y-s2)<13*faixaOlho||Math.abs(y-s3)<10*bigode)return PRETO;
      if(x>724&&x<829&&Math.abs(y-s2)<24)return {cor:CINZA,L:.42,W:.9,lift:.02};
      if(y>s3&&t>2.03)return BRANCO;return[CINZA,c(0xc0bebe)];}
    const mancha=((x-794)/27)**2+((y-colar-14)/19)**2;
    if(t>1.6&&mancha<.88+.32*r)return PRETO;
    if(y<colar+39&&t<2.21&&k>6.8)return [FERR,FERRP];
    if(k>8.4&&t>1.55&&t<2.24&&y<colar+53)return r2>.55?PRETO:PEITO;
    if(t<1.28)return k<2?[c(0x8c7258),c(0xa38a6c)]:Math.sin(19*t+.35*k)+.65*r2>.7?[RISCO,c(0x553825)]:[DORSO,DORSOP];
    const f=sm(5.6,8,k);return[mix(mix(VENTRE,FLANCO,sm(2.1,1.5,t)*.85),PEITO,f),mix(VENTRE,PEITO,f*.6)];},
  olho:{p:[786,211],r:.276,fundo:.35,livre:1.62,pupila:.65,iris:[0x36261b,0x755739],pele:0x9d9383},
  bico:{cima:[844,190],boca:[822,217],baixo:[838,236],ponta:[916,217],w:.58,altura:1.10,curva:1.5,gonis:1.3,fina:1.6,cor:(x,h,sup)=>sup?mix(c(0x3d3936),c(0x6a6761),h*.4):mix(c(0xc9b8a8),c(0x9a8c80),x)},
  asa:{punho:[742,392],ponta:[385,442],maior:0xf0ece2,media:0xf2eee6,menor:()=>H(++m,7)>.5?c(0x8a6a4e):c(0xa07c5a),forro:0xcfc8bc,maiorP:0x7a624c},
  cauda:{base:[400,455],ponta:[128,518],perfil:m=>.97+.03*m*m},
  perna:{cor:[c(0xb58a78),c(0xdab4a0)],calcao:0xc8bba8,unha:0x6a5448},anda:{pula:true},escapular:.6,
  pintas:{primaria:orla(0x3c3027,0x4a3c30,0xa98a66,.14),secundaria:orla(0x32281f,0x43352a,0xb0703c,.36),terciaria:orla(0x2a2019,0x3a2d23,0xc4793e,.36,{ponta:.05}),retriz:orla(0x4a3d32,0x58493c,0xa08a70,.18),coberta:(q,x,rel,l,n)=>mix([.30+.06*n,.21+.04*n,.14+.03*n],[1,1,1],Math.max(sm(.75,.86,x)*sm(1,.83,rel),0)+(sm(.55,.85,rel)*.28))},
  ficha:{comprimento:'cerca de 15 cm',peso:'cerca de 20 g',asa:'64 mm',bico:'14 mm',cauda:'59 mm',tarso:'24 mm'}
});
