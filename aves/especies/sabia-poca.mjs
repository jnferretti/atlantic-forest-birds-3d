// Adulto de bico amarelado. Perfil desenhado e medidas estimadas.
import {molde,c,mix,sm,orla,rampa} from '../gerador/molde.mjs';
const pardo=c(0x786d58),oliva=c(0x887e65),peito=c(0xb3a796),ventre=c(0xe9e5da),garganta=c(0xe4dcc9),risco=c(0x665944);
export default molde({
  chave:'sabia-poca',nome:'Sabiá-poca',cientifico:'Turdus amaurochalinus',semente:521,chao:true,px:40,pe:[605,533],
  medidas:{asa:111,sec:87,cauda:92,tarso:31,bicoLarg:5.1,bicoAlt:6.2},
  D:[[360,331],[395,303],[439,272],[481,249],[536,221],[588,201],[642,185],[691,172],[725,156],[748,133],[775,115],[805,106],[835,106],[861,114],[884,128],[902,140]],
  V:[[363,386],[415,391],[462,392],[521,396],[575,408],[630,421],[691,408],[747,375],[786,331],[817,289],[839,250],[851,222],[864,204],[880,190],[889,178],[902,170]],
  cor:({k,t,r,r2,x,y})=>{
    if(k>9.45&&t>2.19){
      const traco=Math.sin(.21*x+.089*y+.6*r);
      return traco>.55&&t<2.98?[risco,mix(risco,garganta,.37)]:garganta;
    }
    if(k>9.4&&t>1.15&&y<173&&x>850)return risco;
    if(k>9.4||t<1.4)return[mix(pardo,oliva,.43*r),mix(pardo,oliva,.4+.6*r2)];
    const f=Math.max(sm(5.1,8.2,k+.43*r),.79*sm(2.47,1.6,t));
    return[mix(ventre,peito,f),mix(ventre,peito,.76*f)];
  },
  olho:{p:[847,158],r:.325,anel:1.23,pele:0x84745e,borda:0x594735,iris:[0x281a0e,0x503321],palpebra:0x806e53},
  bico:{cima:[902,140],boca:[888,159],baixo:[902,170],ponta:[978,161],w:.535,curva:2.04,gonis:1.5,gancho:.027,cor:(x,h,sup)=>mix(c(sup?0x9d783e:0xdca448),c(0x605338),sm(.38,.96,x)*.86),dentro:0xd69142},
  asa:{punho:[752,328],ponta:[313,363],maior:0x766951,media:0x82745c,menor:0x83755e,forro:0xb09b78,maiorP:0x8c7b60},
  cauda:{base:[373,362],ponta:[47,496],perfil:m=>1-.022*m*m},
  perna:{cor:[c(0x7e695b),c(0xb8a083)],calcao:0xb8ad97,unha:0x594739,incl:15},
  anda:{pula:true,dur:.33,larg:2.97,ergue:1.18},mov:{hz:10.2,amp:56,meio:11,flaps:4,ciclos:5},
  canto:{incl:5,dur:2.1,s:[[.23,.45,.7],[.61,.89,.86],[1.32,1.65,1]]},
  pintas:{primaria:orla(0x4d4539,0x5a5041,0x88765b,.13),secundaria:orla(0x544835,0x635747,0x887a60,.26),terciaria:orla(0x5b503e,0x70624c,0x948368,.28),retriz:orla(0x514839,0x5a503d,0x766950,.17),coberta:rampa(.75,.17)},
  ficha:{comprimento:'cerca de 22 cm',peso:'cerca de 60 g',asa:'111 mm',bico:'20 mm',cauda:'92 mm',tarso:'31 mm'}
});
