// Adulto. Perfil esquemático em centímetros, medidas estimadas em milímetros.
import {molde,c,s,mix,sm,lisa,rampa} from '../gerador/molde.mjs';
const preto=0x13151c,castanho=0x873e27,escudo=0xcd1a26;
const ave=molde({
  chave:'jacana',nome:'Jaçanã',cientifico:'Jacana jacana',semente:94,chao:true,jeito:'pombo',
  medidas:{asa:141,tarso:54,cauda:44,bicoLarg:5.5,bicoAlt:7},px:1,pe:[0,0],pena:.89,
  D:[[-9,-12],[-7,-13],[-5,-13.7],[-3,-14.4],[-1,-14.9],[1,-15.1],[2.5,-15.4],[3.6,-16],[4,-17],[4.2,-18.4],[4.6,-19.5],[5.4,-20.3],[6.6,-20.6],[7.5,-20.4],[8.1,-19.9],[8.45,-19.2]],
  V:[[-9,-11.5],[-7,-10.5],[-5,-9.5],[-3,-8.9],[-1,-8.7],[1,-8.9],[3,-9.5],[4.5,-10.5],[5.6,-12],[6.3,-14],[6.5,-15.7],[6.9,-17],[7.5,-17.7],[8,-18],[8.3,-18.3],[8.45,-18.5]],
  idx:{corpo:4,peito:6,p1:8,p2:9.6,cab:11.3},
  cor:({k,t,x,y})=>{
    // Escudo frontal e lobos vermelhos na base da mandíbula.
    if(k>12 && (x>7.24+.43*t&&t<1.5||x>7.65&&y>-18.65))return {cor:escudo,L:0};
    if(k<7.4&&t<1.26)return [castanho,0x9a4a2e];
    return [preto,0x20202a];
  },
  olho:{p:[6.95,-19.1],r:.37,iris:[0x4f2117,0x994828],pele:0x33201e},
  bico:{cima:[8.45,-19.2],boca:[8.45,-18.8],baixo:[8.45,-18.5],ponta:[11.1,-18.1],
    cor:x=>mix(c(escudo),c(0xffcc36),sm(.17,.25,x))},
  asa:{punho:[3,-12.7],ponta:[-11,-11.1],recuo:.16,largP:.074,maior:castanho,media:0x96452b,menor:0x783521,forro:0xb3b35f,braco:c(castanho)},
  cauda:{base:[-6.7,-11.8],ponta:[-11,-11.2],larg:1.2,perfil:m=>1-.008*m*m},
  pintas:{primaria:(q,x,r,l,n)=>mix(s(0xdce586),s(0x24232a),sm(.49,.62,x+.05*r)),
    secundaria:(q,x)=>mix(s(0xd8e586),s(castanho),sm(.31,.45,x)),terciaria:lisa(0x713323,castanho),retriz:lisa(0x54291f,castanho),coberta:rampa(.81)},
  perna:{calcao:preto,cor:[0x445344,0x879479],unha:0x59543f,dedos:.96,grosso:.83,penas:.36,x:1.15,incl:19},
  recolhe:[27,10,75],anda:{dur:.89,larg:6.3,apoio:.67,ergue:3.1,baixa:.92,incl:4,cabeca:.92,rolo:15,dobra:18},
  mov:{incl:16,cab:-16,amp:51,hz:5.8,flaps:5,ciclos:6},
  canto:{dur:1.7,incl:4,s:[[.13,.23,.7],[.32,.45,.95],[.55,.66,.8],[.83,.95,1],[1.12,1.25,.72]]},
  ficha:{comprimento:'cerca de 23 cm',asa:'≈ 14,1 cm',tarso:'≈ 5,4 cm',cauda:'≈ 4,4 cm',bico:'≈ 2,7 cm'}
});
ave.asa.esporao=[.63,.13,c(0xf0b931)];
// Dedos abertos e unhas alongadas distribuem o peso sobre a vegetação flutuante.
ave.perna.dedos=[
  {c:3.95,r:.147,ang:.21,dx:0,dz:-.09,tras:true,unha:2.8},
  {c:4.8,r:.145,ang:-.48,dx:-.11,dz:.06,unha:1.35},
  {c:6.35,r:.158,ang:.10,dx:0,dz:.12,unha:1.55},
  {c:5.58,r:.151,ang:.72,dx:.11,dz:.06,unha:1.45}
];
const pinça=(t,f,lado=0,bico=0)=>[t,{inclina:51*f,cab:[lado,41*f,0],avanca:.7*f,sobe:-3.65*f,bico,cauda:-6*f}];
ave.come={dur:1.54,q:[pinça(0,0),pinça(.31,.74,-8),pinça(.46,1,-6,6),pinça(.56,.87,-5),pinça(.81,.82,8),pinça(.93,1,8,5),pinça(1.04,.81,7),pinça(1.54,0)]};
export default ave;
