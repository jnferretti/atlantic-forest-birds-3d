// Macho adulto de ventre branco. Perfil desenhado e medidas estimadas.
import {molde,c,mix,sm,orla,rampa} from '../gerador/molde.mjs';
const preto=c(0x141619),branco=c(0xf0eee8),cinza=c(0x777d7d),dorso=c(0x696f6e);
export default molde({
  chave:'coleirinho',nome:'Coleirinho',cientifico:'Sporophila caerulescens',semente:503,px:78,pe:[586,530],
  medidas:{asa:55,sec:46,cauda:44,tarso:15,bicoLarg:6.2,bicoAlt:7.2},
  D:[[342,392],[380,364],[420,337],[460,311],[504,282],[543,254],[585,237],[620,215],[643,192],[662,170],[680,153],[712,139],[746,135],[772,138],[797,147],[814,163]],
  V:[[353,453],[402,461],[455,473],[507,481],[559,480],[610,467],[660,452],[714,427],[754,385],[780,340],[792,300],[795,274],[800,250],[806,236],[811,228],[814,224]],
  densidade:.77,desenho:k=>k>7,padraoContinuo:k=>k>6.6,ruidoPerfil:.05,tremido:.02,
  cor:({x,y,k,t,r})=>{
    // A faixa malar clara termina em cunha antes do colar branco.
    if(k>7.2&&t>1.35){
      const altura=y-.18*(x-778);
      if(altura<254){
        if(x>724&&Math.abs(y-213+.34*(x-804))<6+.062*(804-x))return branco;
        if(t>1.95||x>763&&y>180)return preto;
        return cinza;
      }
      if(altura<293)return branco;
      if(altura<319&&t>1.58)return preto;
      return branco;
    }
    if(t<1.39||k>10.3&&t<1.6)return[mix(dorso,cinza,r),cinza];
    return mix(branco,cinza,.42*sm(2.12,1.42,t));
  },
  olho:{p:[757,193],r:.217,pele:0x242428,iris:[0x261812,0x38271c]},
  bico:{cima:[814,163],boca:[801,197],baixo:[814,224],ponta:[865,203],w:.55,curva:1.46,gonis:1.25,fina:1.27,cor:(x,h,sup)=>mix(c(sup?0x9b9a61:0xd7cc8c),c(0x5c5c42),sm(.48,1,x)*.8)},
  asa:{punho:[736,330],ponta:[319,404],maior:0x494e52,media:0x6b7275,menor:0x777e82,forro:0xc7c8c7},
  cauda:{base:[352,419],ponta:[48,557],perfil:m=>.99+.01*m*m},
  perna:{cor:[c(0x443e37),c(0x806f5f)],calcao:0xd5d3ce,incl:35},
  mov:{hz:16,amp:57,flaps:5,ciclos:7},canto:{incl:8,dur:1.8,s:[[.14,.34,.8],[.38,.52,.68],[.57,.9,1],[1.01,1.13,.65],[1.19,1.47,.91]]},
  pintas:{primaria:orla(0x202328,0x303439,0x7c8182,.12),secundaria:orla(0x222529,0x323538,0x979c9a,.18),terciaria:orla(0x28292d,0x393a3b,0x888f90,.25),retriz:orla(0x212327,0x2c2e31,0x535758,.13),coberta:rampa(.66)},
  ficha:{comprimento:'cerca de 11 cm',peso:'cerca de 10 g',asa:'55 mm',bico:'9 mm',cauda:'44 mm',tarso:'15 mm'}
});
