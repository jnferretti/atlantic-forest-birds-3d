// Macho adulto. Perfil original, medidas e movimentos estimados.
import {molde,c,mix,sm,orla,rampa} from '../gerador/molde.mjs';
const preto=0x222021,marfim=0xede3ca;
export default molde({
  chave:'pica-pau-anao-de-coleira',nome:'Pica-pau-anão-de-coleira',cientifico:'Picumnus temminckii',
  semente:613,px:88,pe:[522,497],gordo:.96,testa:.95,densidade:.91,tremido:.018,ruidoPerfil:.07,
  desenho:(k,t)=>k>1.4&&k<9.2&&t>1.52,
  padraoContinuo:(k,t)=>k>1&&k<9.8&&t>1.43,
  medidas:{asa:48,sec:40,cauda:29,tarso:13,bicoLarg:4,bicoAlt:4.3},
  D:[[286,359],[308,320],[339,282],[374,247],[413,218],[453,193],[486,169],[516,145],[540,117],[564,88],[595,68],[633,57],[670,59],[705,71],[733,91],[749,111]],
  V:[[303,398],[346,423],[398,441],[450,449],[506,445],[559,426],[603,393],[639,352],[660,309],[674,269],[682,237],[695,211],[709,190],[727,175],[740,161],[749,151]],
  cor:({x,y,t,k,r})=>{
    if(k>8&&y<102+.11*(x-600)&&t<1.48){
      if(x>680)return {cor:preto,ponta:r>.52?0xef3a22:preto,W:.76};
      return {cor:preto,ponta:r>.79?marfim:preto,W:.85};
    }
    if(k>8&&y<218&&t<2.36){
      if(y<146&&x>622)return preto;
      if(y<166&&x>661)return marfim;
      return[0x99502b,0xd88d47];
    }
    if(t<1.34)return k>6.9?[0x9e592e,0xc77e40]:[0x665c39,0x92835a];
    if(k>11)return[0xc7ae89,marfim];
    // Suaviza a passagem entre faixas adjacentes em cada pena.
    const faixa=Math.cos((y-.3*x)*.168);
    const tinta=mix(c(marfim),c(preto),sm(-.52,.37,faixa));
    return {cor:tinta,ponta:tinta,L:.72,lift:.018,amostras:5};
  },
  olho:{p:[678,124],r:.226,pele:0x51453b,iris:[0x28160e,0x60391f]},
  bico:{cima:[749,111],boca:[734,134],baixo:[749,151],ponta:[837,124],fina:1.18,fio:.68,curva:1.08,gonis:1.12,cor:(x,h,sup)=>mix(c(0x272326),c(0x87847b),sup?.21*h:.65*(1-x))},
  asa:{punho:[596,277],ponta:[234,424],maior:0x71623f,media:0x85754e,menor:0x887a51,forro:0xb19770},
  cauda:{n:12,base:[315,366],ponta:[119,520],perfil:m=>1-.18*m*m,larg:.64,fechada:1.14},
  perna:{zigo:true,poleiro:2.8,incl:59,dedos:1.38,garra:1.32,grosso:1.06,cor:[0x576064,0x929794],calcao:0xb59e76,unha:0x353031},
  pintas:{primaria:orla(0x433c31,0x574f39,0x968457),secundaria:orla(0x504834,0x60583e,0xab9866,.22),terciaria:orla(0x5e5339,0x706144,0xb6a174,.25),retriz:orla(0x171618,0x282421,marfim,.31,{dentro:true}),coberta:rampa(.67,.18)},
  mov:{tronco:46,apoio:36,hz:19,amp:53,meio:8,cauda:4,flaps:5,ciclos:7},canto:{incl:4},
  ficha:{comprimento:'cerca de 10 cm',peso:'cerca de 10 g',asa:'48 mm',bico:'10 mm',cauda:'29 mm',tarso:'13 mm'}
});
