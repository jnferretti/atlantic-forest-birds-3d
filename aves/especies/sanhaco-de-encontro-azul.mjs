// Adulto. Perfil, dimensões e tempos estimados.
import {molde,c,mix,sm,orla,rampa} from '../gerador/molde.mjs';
const dorso=c(0x538897),coroa=c(0x77a3b8),azul=c(0x3895bb),peito=c(0x85a6b4),claro=c(0xb4c9cf);
export default molde({
  chave:'sanhaco-de-encontro-azul',nome:'Sanhaço-de-encontro-azul',cientifico:'Thraupis cyanoptera',semente:613,px:45,pe:[544,552],
  medidas:{asa:96,sec:76,cauda:72,tarso:21,bicoLarg:7.6,bicoAlt:8.5},
  D:[[280,437],[319,391],[362,347],[406,306],[454,273],[500,239],[548,209],[589,188],[617,163],[639,141],[661,126],[697,112],[727,108],[759,111],[782,121],[801,136]],
  V:[[300,500],[356,484],[424,472],[484,458],[542,442],[603,425],[658,397],[701,358],[733,318],[754,278],[761,245],[773,224],[782,210],[795,201],[802,194],[806,188]],
  gordo:1.04,testa:.96,escapular:.53,ruidoPerfil:.14,
  cor:({k,t,r})=>{
    if(k>6.2&&k<7.75&&t>1.2&&t<1.56)return [0x395aa9,0x5488e3];
    if(k>8.4)return [mix(coroa,peito,.5*r),mix(coroa,claro,sm(.92,2.82,t)*.68)];
    if(t<1.26)return k<2?[dorso,azul]:[mix(dorso,coroa,r*.3),coroa];
    const f=sm(1.7,2.91,t)*.55+sm(5,1,k)*.35;
    return [mix(peito,claro,f*.67),mix(peito,claro,f)];
  },
  olho:{p:[746,151],r:.32,fundo:.42,pele:0x263240,iris:[0x251c15,0x514233]},
  bico:{cima:[801,136],boca:[783,166],baixo:[806,188],ponta:[879,170],altura:1.21,w:.64,curva:1.76,gonis:1.42,gancho:.033,
    cor:(x,h,sup)=>mix(c(0x23282c),c(0x858f9e),sup?.23*h:.87-.52*x)},
  asa:{punho:[706,332],ponta:[299,461],maior:0x315980,media:0x306dab,menor:0x418fdb,forro:0x929dab,maiorP:0x2a608f},
  cauda:{base:[305,456],ponta:[45,633],perfil:m=>.964+.036*m*m},
  perna:{cor:[0x404751,0x6f7985],calcao:0x7599aa,unha:0x282932,incl:38},
  pintas:{primaria:orla(0x232731,0x323e4e,0x316792,.21),secundaria:orla(0x273241,0x35465a,0x327cb2,.35),terciaria:orla(0x263646,0x38546e,0x3985c4,.39),retriz:orla(0x1c2b3c,0x26394c,0x32628e,.34),coberta:rampa(.78,.07)},
  mov:{hz:11,amp:55,meio:9,flaps:5,ciclos:6},canto:{incl:6,dur:1.98,s:[[.24,.46,.85],[.51,.64,.92],[.92,1.16,.76],[1.3,1.59,1]]},
  ficha:{comprimento:'cerca de 18 cm',asa:'96 mm',bico:'17 mm',cauda:'72 mm',tarso:'21 mm'}
});
