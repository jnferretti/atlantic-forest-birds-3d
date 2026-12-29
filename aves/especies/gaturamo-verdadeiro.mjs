// Macho adulto. Perfil original, medidas e ritmo de canto estimados.
import {molde,c,s,sm,mix,orla,rampa} from '../gerador/molde.mjs';
const noite=c(0x101423),anil=c(0x273665),ouro=c(0xffbd0d),lima=c(0xffde39);
export default molde({
  chave:'gaturamo-verdadeiro',nome:'Gaturamo-verdadeiro',cientifico:'Euphonia violacea',semente:409,px:80,pe:[524,508],gordo:.98,testa:.96,escapular:.78,peitoral:.72,
  medidas:{asa:62,sec:48,cauda:34,tarso:14,bicoLarg:6.6,bicoAlt:7},
  D:[[259,264],[305,230],[357,198],[402,175],[450,152],[491,137],[526,128],[553,110],[573,88],[597,68],[623,57],[653,53],[688,55],[719,65],[744,82],[766,104]],
  V:[[261,314],[305,351],[352,390],[397,411],[452,422],[514,419],[574,407],[632,380],[676,343],[706,298],[721,252],[727,212],[734,187],[745,175],[756,168],[766,163]],
  cor:({x,y,k,t,r})=>{
    if(x>692+.30*(y-60)&&y<88+.23*(x-680)&&t<1.18)return[ouro,lima];
    if(y>164&&t>2.18-.002*(y-164))return[ouro,lima];
    if(t<1.46||k>8.7+.56*(t-1.6)||x>701&&y<258){
      const f=sm(1.7,.4,t)*(.5+.5*r);
      return[mix(noite,anil,f*.65),mix(c(0x151932),anil,f)];
    }
    return[mix(c(0xeb9210),ouro,.55+r*.45),mix(ouro,lima,sm(7,2,k))];
  },
  olho:{p:[708,114],r:.26,pele:0x171726,palpebra:0x212744},
  bico:{cima:[765,104],boca:[737,137],baixo:[762,163],ponta:[827,141],w:.54,fina:1.25,curva:1.48,gonis:1.65,gancho:.045,cor:(x,h,sup)=>mix(c(0x11151e),c(0x596075),sup?.18*h:.62*(1-x))},
  asa:{punho:[640,263],ponta:[167,297],maior:0x1a2140,media:0x242b50,menor:0x26345f,forro:0x413f47},
  cauda:{base:[282,286],ponta:[58,322],perfil:m=>.976+.024*m},
  perna:{cor:[0x45424a,0x7d7372],calcao:0xeeb31d,grosso:1.03},
  pintas:{primaria:orla(0x10121c,0x212332,0x374365,.10),secundaria:orla(0x10121e,0x191f32,0x2c3b69,.21),terciaria:orla(0x141624,0x191d37,0x324074,.32),retriz:(q,x,rel,l,n)=>mix(mix(s(0x111420),s(0x242940),n),s(0xefefea),sm(.61,.74,x)*sm(.99,.93,x)*(l>0?sm(-.05,-.12,q):0)),coberta:rampa(.57,.08)},
  mov:{hz:14,amp:61,cauda:2,meio:14},canto:{dur:2.4,incl:3,s:[[.2,.38,.7],[.46,.63,.9],[.69,.83,.6],[1.1,1.34,1],[1.46,1.55,.72],[1.67,1.92,.86]]},
  ficha:{comprimento:'cerca de 11,5 cm',peso:'cerca de 15 g',asa:'62 mm',bico:'10 mm',cauda:'34 mm',tarso:'14 mm'}
});
