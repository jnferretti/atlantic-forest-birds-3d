// Macho adulto. Perfil, dimensões e tempos estimados.
import {molde,c,mix,sm,orla,rampa} from '../gerador/molde.mjs';
const aco=c(0x204777),escuro=c(0x0f182b),castanha=c(0x63261c),cobre=c(0x89381e);
export default molde({
  chave:'ferro-velho',nome:'Ferro-velho',cientifico:'Euphonia pectoralis',semente:607,px:73,pe:[526,512],
  medidas:{asa:63,sec:49,cauda:37,tarso:15,bicoLarg:6.7,bicoAlt:7.4},
  D:[[232,316],[272,279],[324,247],[378,215],[432,188],[478,163],[518,143],[551,118],[573,92],[600,70],[632,56],[669,52],[705,59],[735,73],[758,93],[773,112]],
  V:[[248,372],[290,389],[346,405],[401,417],[455,421],[511,413],[565,395],[616,366],[661,332],[698,294],[728,255],[737,220],[745,199],[755,185],[765,177],[773,169]],
  gordo:.90,testa:.94,escapular:.67,peitoral:.97,ruidoPerfil:.12,
  cor:({k,t,r,x,y})=>{
    // Mancha amarela em cada lado do peito, mantendo o centro azul.
    if(t>1.21&&t<2.43&&Math.hypot((x-649)/82,(y-268)/64)<1&&
      Math.hypot((x-586)/58,(y-223)/40)>.96)return {cor:0xf4bb14,ponta:0xffdb38,L:1.02,W:1.2};
    if(t>1.81&&k<7.54+.25*Math.cos(t))return [mix(castanha,cobre,.65*r),cobre];
    return [mix(escuro,aco,.32*r),mix(escuro,aco,.27+.57*sm(2.2,.3,t))];
  },
  olho:{p:[708,121],r:.264,anel:1.12,iris:[0x261711,0x543021],pele:0x151a25},
  bico:{cima:[773,112],boca:[750,145],baixo:[773,169],ponta:[871,153],w:.54,altura:.85,curva:1.92,gonis:1.71,fina:1.34,gancho:.086,
    cor:(x,h,sup)=>mix(c(sup?0x627a91:0x99a8b3),c(0x131924),sm(.48,.90,x))},
  asa:{punho:[619,260],ponta:[205,314],maior:0x16213b,media:0x192a4c,menor:0x253d69,forro:0x3e4050},
  cauda:{base:[254,342],ponta:[6,446],perfil:m=>.959+.041*m*m,larg:.63},
  perna:{cor:[0x4b4a4f,0x84828a],calcao:0x81361d,unha:0x2f2e33,grosso:1.04},
  pintas:{primaria:orla(0x111219,0x1d202b,0x2a3c63,.14),secundaria:orla(0x131521,0x202433,0x294371,.22),terciaria:orla(0x141b2b,0x1d2945,0x2d4875,.33),retriz:orla(0x080e1b,0x101828,0x202e47,.22),coberta:rampa(.71,.07)},
  mov:{hz:14.7,amp:59,meio:12,cauda:4},canto:{incl:4,dur:1.86,s:[[.21,.33,.62],[.39,.57,.8],[.79,.93,.91],[1.05,1.25,1],[1.35,1.55,.72]]},
  ficha:{comprimento:'cerca de 12 cm',asa:'63 mm',bico:'13 mm',cauda:'37 mm',tarso:'15 mm'}
});
