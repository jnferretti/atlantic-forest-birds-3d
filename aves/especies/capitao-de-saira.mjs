// Adulto, forma nominal do Sudeste e Sul. Perfil e medidas estimados.
import {molde,c,mix,sm,orla,rampa} from '../gerador/molde.mjs';
const cinza=c(0x737785),ruivo=c(0x945333),canela=c(0xd58139),ventre=c(0xe7b765);
export default molde({
  chave:'capitao-de-saira',nome:'Capitão-de-saíra',cientifico:'Attila rufus',semente:479,jeito:'tirano',px:47,pe:[571,635],
  medidas:{asa:95,sec:79,cauda:84,tarso:24,bicoLarg:9.3,bicoAlt:9},
  D:[[291,463],[334,432],[374,403],[420,365],[461,326],[499,293],[532,261],[555,221],[571,182],[589,147],[618,118],[659,102],[700,101],[741,111],[779,129],[800,154]],
  V:[[299,499],[353,526],[414,544],[477,544],[539,528],[586,502],[627,467],[665,426],[688,380],[701,329],[710,287],[719,255],[729,234],[748,214],[773,202],[800,195]],
  gordo:.89,testa:.92,peitoral:.8,escapular:.85,ruidoPerfil:.17,
  cor:({x,y,k,t,r})=>{
    // Transição cinza, garganta cinza-pérola e laterais do peito canela.
    const frente=sm(1.31,2.42,t);
    const nuca=sm(7.96,10.16,k+.36*(r-.5)+.24*Math.cos(t));
    const papo=sm(2.01,2.72,t)*sm(7.65,10.1,k);
    const estria=Math.sin(t*33+.74*k)>.5+.24*r;
    const garganta=mix(cinza,c(0xdedcce),papo*(estria?.95:.57));
    const tom=mix(ruivo,canela,.22+.56*frente+.17*r);
    const frenteRuiva=mix(tom,c(0xe97e27),sm(1.48,2.12,t)*.85);
    const peito=mix(frenteRuiva,ventre,frente*sm(7.6,3.6,k)*.86);
    const cor=mix(peito,garganta,nuca);
    return [cor,mix(cor,c(0xe4d6c1),.08+.11*r)];},
  olho:{p:[730,155],r:.37,pupila:.65,iris:[0x2a180f,0x563622],pele:0x303032,palpebra:0x444747},
  bico:{cima:[800,154],boca:[771,177],baixo:[800,195],ponta:[922,193],curva:3.18,w:.65,fina:1.92,altura:1.15,gonis:1.68,gancho:.125,retorno:.036,inf:.86,cor:(x,h,sup)=>sup?mix(c(0x302925),c(0x524841),.6*h):mix(c(0xc7b7a2),c(0x57453b),sm(.32,1,x))},
  asa:{punho:[681,347],ponta:[272,525],maior:0x874d33,media:0xa5673c,menor:0x995939,forro:0xbe7241},
  cauda:{base:[347,466],ponta:[69,677],perfil:m=>1-.07*m*m,larg:1.39,fechada:1.4,telha:.39},
  perna:{cor:[0x4b4c50,0x8b8a86],calcao:0xb16942,unha:0x393737,grosso:.95,incl:31},
  pintas:{primaria:orla(0x4a2b21,0x71402a,0x9b492a,.23),secundaria:orla(0x5f301e,0x7d3b23,0xb35932,.37),terciaria:orla(0x71361d,0x994526,0xb55a30,.35),retriz:orla(0x6f422e,0x915436,0xb97a4e,.28),coberta:rampa(.68,.13)},
  mov:{hz:9.1,amp:55,meio:11,cauda:5},canto:{dur:2.65,incl:8,s:[[.3,.59,.59],[.69,1.02,.67],[1.1,1.44,.77],[1.53,1.87,.88],[1.94,2.35,1]]},
  ficha:{comprimento:'cerca de 21 cm',asa:'95 mm',cauda:'84 mm',bico:'26 mm',tarso:'24 mm'}
});
