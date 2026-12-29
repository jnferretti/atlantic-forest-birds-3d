// Macho adulto. Perfil original e medidas estimadas.
import {molde,c,s,sm,mix,orla} from '../gerador/molde.mjs';
const preto=c(0x101114),ardosia=c(0x293038),rugia=orla(0x101115,0x202227,0x30343a,.14);
export default molde({
  chave:'papa-taoca-do-sul',nome:'Papa-taoca-do-sul',cientifico:'Pyriglena leucoptera',
  semente:632,px:63,pe:[513,572],gordo:.89,testa:.91,escapular:.51,peitoral:.59,
  medidas:{asa:76,sec:62,cauda:74,tarso:26,bicoLarg:6.2,bicoAlt:5.7},
  D:[[213,316],[256,287],[305,262],[349,239],[393,218],[441,194],[494,174],[533,160],[551,147],[580,117],[608,97],[644,83],[678,81],[708,92],[736,110],[757,136]],
  V:[[221,359],[269,389],[322,411],[382,430],[434,438],[488,434],[544,424],[599,403],[644,365],[679,322],[694,271],[700,239],[712,214],[728,195],[745,183],[758,175]],
  cor:({k,t,r})=>{
    const brilho=(.32+.5*r)*sm(2.91,.19,t);
    return [mix(preto,ardosia,brilho),mix(c(0x1b1c21),c(0x353b40),brilho*sm(1,6,k))];
  },
  olho:{p:[691,144],r:.337,pupila:.48,iris:[0xc5110c,0xf54014],pele:0x292329,borda:0x1c1619,palpebra:0x25272a},
  bico:{cima:[757,136],boca:[734,157],baixo:[758,175],ponta:[863,170],curva:1.86,gancho:.061,fina:1.36,cor:(x,h,sup)=>mix(c(0x15171b),c(0x606469),sup?.16*h:.58*(1-x))},
  asa:{punho:[632,298],ponta:[177,364],maior:0xf8f7f1,media:0xcacdd2,menor:0x24282a,maiorP:0x242629,forro:0x252629,braco:preto},
  cauda:{base:[278,314],ponta:[12,312],larg:.88,perfil:m=>1-.14*m*m,fechada:1.25},
  perna:{cor:[0x44444a,0x80818a],calcao:0x191b20,unha:0x343435,grosso:.94,dedos:.88,incl:30},
  pintas:{primaria:rugia,secundaria:rugia,terciaria:rugia,retriz:orla(0x111114,0x222529,0x303136,.1),coberta:(q,x,r,l,n)=>mix(s(0x1a1c1e),s(0xfdfdf8),sm(.825,.91,x+.023*n)*sm(.98,.56,r))},
  mov:{hz:12.7,amp:62,meio:8,cauda:15},canto:{dur:2.5,incl:7,s:[[.21,.37,1],[.58,.72,.95],[.93,1.09,.9],[1.31,1.46,.84],[1.74,1.91,.8]]},
  ficha:{comprimento:'cerca de 17 cm',asa:'76 mm',cauda:'74 mm',tarso:'26 mm',bico:'17 mm'}
});
