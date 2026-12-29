// Myiozetetes similis, adulto. Contorno traçado em foto CC BY do iNaturalist; medidas do AVONET.
import {molde,c,sm,mix,H,li,lisa,orla,barras,rampa} from '../gerador/molde.mjs';
const OLIVA=c(0x857448),OLIVAP=c(0x988656),CINZA=c(0x4f4a45),CINZAP=c(0x5f5952),BRANCO=c(0xf2efe6),AMAR=c(0xffd91e),AMARP=c(0xffe24a),BRASA=c(0xe2461c);
export default molde({
  chave:'bentevizinho-de-penacho-vermelho',nome:'Bentevizinho-de-penacho-vermelho',cientifico:'Myiozetetes similis',semente:53,jeito:'tirano',px:48,pe:[600,640],
  medidas:{asa:87,sec:73.8,cauda:69.1,tarso:19.6,bicoLarg:5.5,bicoAlt:4.9},
  D:[[300,455],[340,420],[385,375],[425,335],[465,300],[505,262],[545,222],[580,190],[605,160],[630,132],[655,108],[690,95],[730,95],[768,104],[795,122],[812,140]],
  V:[[285,555],[345,560],[410,560],[480,550],[550,532],[610,500],[655,450],[690,390],[715,320],[724,262],[725,232],[732,218],[752,204],[775,196],[793,190],[805,186]],
  cor:({x,y,k,t,r,r2})=>{
    if(k>8.3){
      const topo=li([[600,150],[640,128],[690,112],[740,112],[790,132],[815,150]])(x),mask=li([[600,190],[660,186],[700,190],[760,186],[810,180]])(x);
      if(t<.42&&y<topo)return k>10&&k<13&&t<.16&&r2>.7?[BRASA,CINZA]:[CINZA,CINZAP];
      if(t<1.02&&y<topo+17&&x>628)return BRANCO;
      if(y<mask&&x>590)return[CINZA,mix(CINZAP,CINZA,r)];
      if(x<650&&t<1.35)return[OLIVA,OLIVAP];
      return mix(AMAR,BRANCO,sm(9.35,10.1,k));}
    if(t<1.38-.18*sm(6,8.3,k))return[mix(OLIVA,c(0x74653e),r),OLIVAP];
    return[mix(AMAR,AMARP,r*.4),AMARP];},
  olho:{p:[750,134],r:.33,iris:[0x4a2a18,0x7a4a2c],pupila:.6},
  bico:{cima:[812,150],boca:[798,166],baixo:[804,186],ponta:[873,187],w:.62,curva:1.9,gonis:1.6,fenda:1.2,gancho:.03,cor:(x,h)=>mix(c(0x1b1918),c(0x35312e),h*.4)},
  cerdas:[[4.32,9.95,.22,.8,.1,.5,.55,.022],[4.35,10.0,.22,.85,.3,.45,.5,.022],[4.25,9.8,.26,.75,-.2,.55,.5,.022]],
  asa:{punho:[708,325],ponta:[350,515],maior:0xa28a60,media:0x9d865a,menor:0x8c784c,forro:0xf2e08a,maiorP:0x7a6a4c},
  cauda:{base:[305,500],ponta:[48,655],perfil:m=>.97+.03*m*m},
  perna:{cor:[c(0x2a2624),c(0x4a4440)],calcao:0xf0cc22},
  pintas:{primaria:orla(0x40372c,0x4f4536,0x9a7a48,.12),secundaria:orla(0x42392e,0x524838,0xb09a68,.16,{ponta:.03}),terciaria:orla(0x4a4032,0x5a4e3a,0xbfab7c,.2,{ponta:.05}),retriz:orla(0x443a2c,0x524634,0x8a7444,.14),coberta:rampa(.55)},
  ficha:{comprimento:'cerca de 17,5 cm',peso:'cerca de 28 g',asa:'87 mm',bico:'17 mm',cauda:'69 mm',tarso:'20 mm'}
});
