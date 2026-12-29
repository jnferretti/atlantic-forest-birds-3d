// Macho adulto. Perfil, medidas e movimentos estimados.
import {molde,c,s,mix,sm,orla,barras} from '../gerador/molde.mjs';
const azul=c(0x233d79),negro=c(0x10171e),verde=c(0x1d5156);
const ave=molde({
  chave:'surucua-grande',nome:'Surucuá-grande',cientifico:'Trogon viridis',semente:523,px:26,pe:[442,538],
  medidas:{asa:142,sec:115,cauda:164,tarso:15,bicoLarg:15,bicoAlt:12},
  D:[[298,540],[295,494],[297,446],[304,395],[317,348],[335,306],[352,267],[362,230],[369,193],[381,157],[401,126],[432,104],[467,96],[503,99],[534,113],[557,135]],
  V:[[342,568],[384,551],[427,526],[468,493],[504,450],[531,403],[545,357],[548,316],[543,279],[536,249],[532,225],[534,205],[539,191],[546,181],[552,174],[557,169]],
  gordo:.84,testa:.94,ruidoPerfil:.13,tremido:.05,
  cor:({k,t,x,y,r})=>{
    if(k>8.95||k>6.65&&t>1.22){
      const mascara=sm(457,513,x)*sm(128,162,y)*sm(267,188,y);
      return [mix(azul,negro,mascara),mix(c(0x335798),negro,mascara)];}
    // A base das penas que recobre o ombro continua azul sob as coberteiras.
    if(k>4.2&&k<6.9&&t>1.25&&t<1.92)return [azul,0x2b4884];
    if(t<1.52)return [mix(verde,c(0x125478),sm(5,1,k)),0x26656b];
    return [mix(c(0xf1a913),c(0xffc321),r),0xffd338];},
  olho:{p:[501,158],r:.62,fundo:.33,livre:1.62,anelFundo:.31,anel:1.52,pele:0x83d9f3,palpebra:0x539bb9,borda:0x17222b,iris:[0x190f0b,0x392419],pupila:.71},
  bico:{cima:[557,135],boca:[528,155],baixo:[557,169],ponta:[608,171],w:.65,curva:2.8,gonis:1.35,fenda:1.25,gancho:.15,retorno:.055,inf:.87,fina:2.3,
    cor:(x,h)=>mix(c(0x89a39d),c(0xd8e2cb),.3+.35*h+.25*x),dentro:0xb07660,narina:{s:.22,v:.95}},
  asa:{punho:[513,301],ponta:[305,608],maior:0x687078,media:0x727981,menor:0x646b73,maiorP:0x393b40,forro:0x42474b},
  cauda:{base:[337,506],ponta:[197,909],larg:3.22,perfil:m=>1-.095*m*m,fechada:1.22,telha:.1},
  perna:{cor:[0x525b63,0x8c969e],calcao:0xe9ab24,unha:0x333436,zigo:true,dedos:1.3,grosso:1.06,incl:53,poleiro:.66,x:.52},
  mov:{hz:6.8,amp:56,meio:9,flaps:4,ciclos:6,cauda:6,leque:1.6},
  pintas:{primaria:orla(0x161a21,0x292e36,0xdadcd9,.095),secundaria:barras(0x20242b,0x33373a,0x9da1a3,32,.20),terciaria:barras(0x191d22,0x282e32,0xa8abab,34,.23),
    retriz:(q,u,r,l,n)=>{
      const z=u+.045*q*q+.012*n;
      const marcas=Math.max(sm(.54,.39,z),sm(.035,.012,Math.abs(z-.666)),sm(.032,.012,Math.abs(z-.865)),sm(.955,.985,z));
      return mix(s(0xf5f5ed),s(0x42485a),Math.max(marcas,sm(.18,.025,Math.abs(q))*.75));
    },coberta:barras(0x222222,0x393939,0xb5b9bb,17,.22)},
  ficha:{comprimento:'cerca de 30 cm',peso:'cerca de 90 g',asa:'142 mm',bico:'20 mm',cauda:'164 mm',tarso:'15 mm'}
});
// Pé heterodáctilo, com I e II para trás e III e IV para a frente.
const [I,IV,III,II]=ave.perna.dedos;
ave.perna.dedos=[I,II,III,IV];
// Retrizes centrais escuras, externas claras com marcas subterminais.
ave.cauda.tonalidade=(m,u)=>m<3?[.018,.043,.083]:[1,1,1];
export default ave;
