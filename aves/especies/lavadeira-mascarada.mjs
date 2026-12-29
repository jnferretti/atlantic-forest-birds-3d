// Fluvicola nengeta, adulto. Contorno traçado em foto CC BY do iNaturalist; medidas do AVONET.
import {molde,c,sm,mix,H,li,lisa,orla,barras,rampa} from '../gerador/molde.mjs';
const BRANCO=c(0xf4f3ef),BRANCOP=c(0xffffff),DORSO=c(0xb9b2ab),DORSOP=c(0xcdc7c0),PRETO=c(0x15120f);
export default molde({
  chave:'lavadeira-mascarada',nome:'Lavadeira-mascarada',cientifico:'Fluvicola nengeta',semente:103,ruidoPerfil:.04,tremido:.012,desenho:k=>k>8.2,padraoContinuo:k=>k>7.8,chao:true,claro:.86,px:62,pe:[560,738],
  medidas:{asa:70.5,sec:58.9,cauda:64,tarso:22.1,bicoLarg:4.9,bicoAlt:3.7},
  D:[[300,555],[335,500],[375,450],[415,412],[455,382],[495,352],[530,322],[560,295],[575,265],[595,235],[618,202],[645,177],[680,163],[715,161],[750,167],[772,178]],
  V:[[320,608],[385,604],[445,597],[510,588],[570,567],[625,535],[675,490],[715,440],[740,390],[746,345],[748,310],[755,285],[766,262],[776,243],[782,230],[785,220]],
  cor:({x,y,k,t,r})=>{
    if(k>8.4&&x>598){
      const centro=li([[598,250],[640,220],[680,204],[720,202],[780,199]])(x);
      const espessura=li([[598,4],[640,12],[682,15],[724,12],[780,8]])(x);
      const mascara=sm(598,658,x)*sm(espessura+4,espessura-2,Math.abs(y-centro))*sm(.55,.83,t);
      return [mix(BRANCO,PRETO,mascara),mix(BRANCOP,PRETO,mascara)];
    }
    if(t<1.2&&k>2.2&&k<8.4){const f=sm(8.4,6.8,k)*sm(2.2,3.4,k);return[mix(BRANCO,DORSO,f),mix(BRANCOP,DORSOP,f)];}
    return[mix(BRANCO,c(0xe9e7e2),r*.6),BRANCOP];},
  olho:{p:[692,202],r:.24,pele:0x1a1613,palpebra:0x2a2420},
  bico:{cima:[773,181],boca:[757,205],baixo:[778,214],ponta:[848,193],w:.52,curva:2.1,gonis:1.5,gancho:.02,cor:(x,h)=>mix(c(0x141211),c(0x302c2a),h*.4)},
  asa:{punho:[702,425],ponta:[283,582],maior:0x3c322c,media:0x382f2a,menor:0x352c27,forro:0xd9d6d0,maiorP:0x342b26},
  cauda:{base:[320,580],ponta:[94,685],larg:1.10,fechada:1.33,telha:.39,perfil:m=>1-.067*m*m},
  perna:{cor:[c(0x17161a),c(0x35343a)],calcao:0xe8e6e0,unha:0x111013,grosso:.95},anda:{},escapular:.6,
  pintas:{primaria:orla(0x2b231e,0x382f28,0x5a4c42,.12),secundaria:orla(0x2c241f,0x3a302a,0x6a5a4e,.14),terciaria:orla(0x2f2621,0x3d332c,0x6e5f54,.14),retriz:(q,x,rel,l,n)=>mix(mix([.09,.08,.075],[.14,.125,.11],n),[.96,.955,.94],Math.max(sm(.875,.91,x),sm(.57,.52,x+.047*rel))),coberta:rampa(.74)},
  ficha:{comprimento:'cerca de 15 cm',peso:'cerca de 21 g',asa:'71 mm',bico:'18 mm',cauda:'64 mm',tarso:'22 mm'}
});
