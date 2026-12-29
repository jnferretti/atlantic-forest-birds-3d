// Adulto. Perfil esquemático em centímetros, medidas estimadas em milímetros.
import {molde,c,s,mix,sm,lisa,rampa} from '../gerador/molde.mjs';
const oliva=0x66513a,cinza=0x586882,preto=0x17191e;
const ave=molde({
  chave:'saracura-do-mato',nome:'Saracura-do-mato',cientifico:'Aramides saracura',semente:93,chao:true,jeito:'corvo',
  medidas:{asa:176,tarso:69,cauda:73,bicoLarg:8,bicoAlt:12},px:1,pe:[0,0],
  D:[[-12,-17],[-10,-18],[-8,-18.5],[-5,-19],[-2,-19.6],[1,-20],[3,-20.3],[4.6,-21.5],[5.6,-22.3],[6.55,-24],[7.3,-25.5],[8,-26.5],[9.5,-27],[11,-26.8],[12,-26.2],[12.6,-25.5]],
  V:[[-12,-16],[-10,-14],[-8,-12.4],[-5,-11.4],[-2,-10.9],[1,-11],[4,-11.8],[6.5,-13],[8,-15],[9.4,-17],[10.1,-19.5],[10.4,-21.6],[11,-22.8],[11.8,-23.5],[12.3,-24],[12.6,-24.3]],
  idx:{corpo:4,peito:6,p1:8.2,p2:9.8,cab:11.5},gordo:.9,pena:.97,queixo:.39,testa:.79,
  cor:({k,t,r})=>{
    if(k<1.45||k<3.7&&t>1.6)return preto;
    if(k>5.3&&k<11.4&&t<1.19-.22*Math.max(0,k-9))return mix(c(0x69472e),c(0x8e6240),r);
    if(k>10.6)return mix(c(0x627087),c(0x949da7),sm(2,3,t)*.85);
    const costas=sm(1.7,1.22,t)*sm(11,8,k);
    return mix(mix(c(cinza),c(0x414956),sm(7,3,k)),mix(c(oliva),c(0x805b42),r*.45),costas);
  },
  olho:{p:[10.55,-25.3],r:.55,iris:[0xca1512,0xff4630],pupila:.46,anel:1.23,pele:0xd53630,palpebra:0x706865},
  bico:{cima:[12.6,-25.5],boca:[12.6,-24.8],baixo:[12.6,-24.3],ponta:[17.17,-23.47],altura:1.26,curva:2.07,gonis:1.61,fenda:1.9,fina:1.67,w:.63,narina:{r:.14,s:.37,v:.65},
    cor:(x,h)=>mix(c(0x8ea569),c(0xd2d987),sm(.12,.9,x)*.85+.12*h)},
  asa:{punho:[4,-16],ponta:[-13.5,-16.4],maior:0x574b38,media:oliva,menor:0x785637,forro:0x8d4d35,braco:c(oliva)},
  cauda:{base:[-8.4,-16.4],ponta:[-14,-22.1],larg:1.39,fechada:.9,perfil:m=>1-.168*m*m},
  pintas:{primaria:lisa(0x443329,0x72432f),secundaria:lisa(0x5f3b2a,0x7f4c36),terciaria:lisa(0x625338,oliva),retriz:lisa(preto,0x26252a),coberta:rampa(.74)},
  perna:{cor:[0x9b273b,0xe86666],calcao:0x474d58,dedos:.92,grosso:.81,incl:20,penas:.52,x:.75},
  anda:{dur:.59,larg:8.4,apoio:.59,ergue:3,baixa:1.05,cabeca:1.8,incl:6,rolo:36},
  mov:{incl:14,cab:-13,amp:54,hz:6.8,flaps:6,ciclos:6},
  canto:{dur:2.1,incl:7,s:[[.13,.31,.75],[.46,.7,1],[.84,1,.7],[1.12,1.36,1],[1.49,1.7,.8]]},
  ficha:{comprimento:'cerca de 37 cm',asa:'≈ 17,6 cm',tarso:'≈ 6,9 cm',cauda:'≈ 7,3 cm',bico:'≈ 4,3 cm'}
});
// Inspeciona a serapilheira, pinça e ergue a cauda ao levantar a cabeça.
const busca=(t,f,lado=0,bico=0,cauda=0)=>[t,{inclina:48*f,cab:[lado,39*f,0],avanca:f,sobe:-2.7*f,bico,cauda}];
ave.come={dur:1.86,q:[busca(0,0),busca(.36,.62,12,0,-6),busca(.77,.7,5),busca(.91,1,3,7),busca(1.01,.94,3),busca(1.36,.15,0,2,13),busca(1.86,0)]};
export default ave;
