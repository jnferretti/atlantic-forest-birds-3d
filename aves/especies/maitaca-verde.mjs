// Adulto. Perfil, medidas e movimentos estimados.
import {molde,c,mix,sm,orla,rampa} from '../gerador/molde.mjs';
const musgo=c(0x527044),oliva=c(0x85954f),cinza=c(0x646f61);
export default molde({
  chave:'maitaca-verde',nome:'Maitaca-verde',cientifico:'Pionus maximiliani',semente:521,jeito:'psita',px:25,pe:[453,595],
  medidas:{asa:183,sec:122,cauda:91,tarso:19,bicoLarg:16,bicoAlt:24},
  D:[[231,509],[244,455],[262,404],[284,357],[311,310],[340,272],[369,239],[396,211],[414,183],[430,151],[451,121],[479,101],[514,96],[546,102],[572,118],[588,142]],
  V:[[277,584],[328,582],[387,572],[445,550],[494,517],[533,473],[558,419],[571,368],[572,323],[569,289],[566,261],[568,243],[574,230],[580,219],[585,210],[587,202]],
  gordo:.91,testa:.94,ruidoPerfil:.18,
  cor:({k,t,x,y,r})=>{
    if(k<2.25&&t>1.63)return [0xab2224,0xe04433];
    if(k>9.28){
      const face=mix(cinza,musgo,sm(1.1,2.4,t)*.66);
      return {cor:mix(face,c(0x272e2a),sm(533,579,x)*sm(211,145,y)),ponta:mix(c(0x343f32),c(0x495242),r),L:.86,W:1.15};}
    if(k>6.7&&t>1.37){
      const azul=sm(6.7,8.2,k+.32*r)*sm(1.37,2.45,t)*sm(9.35,8.72,k);
      return [mix(musgo,c(0x394779),azul),mix(c(0x7e925b),c(0x636d96),azul)];}
    return t<1.34?[musgo,0x708748]:[mix(musgo,oliva,.35+.35*r),0x91a55b];},
  olho:{p:[542,157],r:.48,fundo:.31,anelFundo:.3,livre:1.68,anel:1.58,pele:0xf0eddf,borda:0x463e36,iris:[0x29160f,0x673825],palpebra:0xb7b6a8},
  bico:{cima:[588,142],boca:[580,173],baixo:[587,202],ponta:[635,224],altura:1.16,w:.76,curva:3.2,gonis:.85,fenda:1,gancho:.69,retorno:.2,inf:.75,quina:.88,fina:3.2,
    cor:(x,h,sup)=>mix(c(0x26282b),c(0xe2c484),sm(.32,.81,x+.07*h)*(sup?1:.39)),dentro:0x985d52,narina:{s:.2,v:1.12}},
  asa:{punho:[552,328],ponta:[187,604],maior:0x456b3c,media:0x557a41,menor:0x638344,maiorP:0x326454,forro:0x739154},
  cauda:{base:[279,517],ponta:[107,666],larg:1.95,perfil:m=>1-.12*m*m,fechada:1.48},
  perna:{cor:[0x68615c,0xa49b90],calcao:0x778c46,unha:0x393433,zigo:true,dedos:1.44,grosso:1.44,incl:52,poleiro:.94,x:.58},
  mov:{hz:7.3,amp:51,meio:6,flaps:7,ciclos:8,cauda:-7,leque:2.1},
  pintas:{primaria:orla(0x223530,0x305650,0x347772,.28),secundaria:orla(0x28533d,0x377251,0x4b8560,.23),terciaria:orla(0x416234,0x537943,0x759445,.2),retriz:orla(0x335833,0x527d42,0x346f85,.32),coberta:rampa(.73,.19)},
  ficha:{comprimento:'cerca de 27 cm',peso:'cerca de 250 g',asa:'183 mm',bico:'30 mm',cauda:'91 mm',tarso:'19 mm'}
});
