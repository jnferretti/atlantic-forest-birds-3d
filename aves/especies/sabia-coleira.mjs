// Adulto de flancos ferrugíneos. Perfil, medidas e tempos estimados.
import {molde,c,mix,sm,orla,rampa} from '../gerador/molde.mjs';
const pardo=c(0x685641),oliva=c(0x786b50),branco=c(0xf3ece0),ferrugem=c(0xc57834);
export default molde({
  chave:'sabia-coleira',nome:'Sabiá-coleira',cientifico:'Turdus albicollis',semente:419,chao:true,px:38,pe:[569,549],gordo:.87,peitoral:.62,escapular:.61,
  medidas:{asa:109,sec:89,cauda:87,tarso:32,bicoLarg:5.5,bicoAlt:6.4},
  D:[[316,349],[362,313],[407,281],[454,250],[502,225],[550,205],[603,189],[650,173],[689,153],[719,132],[746,116],[779,108],[808,110],[834,119],[852,133],[867,148]],
  V:[[320,402],[378,408],[431,406],[486,409],[539,417],[598,435],[649,420],[698,389],[742,345],[771,288],[786,250],[801,225],[819,207],[838,189],[852,180],[867,173]],
  ruidoPerfil:.055,tremido:.04,cor:({k,t,r,r2})=>{
    const garganta=k+.24*(Math.PI-t)+.04*r2;
    if(k>8.3&&t>1.73){
      if(garganta>10.51)return {cor:0x292322,ponta:0x332925,L:.54};
      if(garganta>9.03)return {cor:branco,ponta:0xfcfaf1,L:.59,W:1.25};
    }
    if(k>8.3&&t>1.6)return [0xa99e8d,0xd4cbbc];
    if(k>8.6)return [0x372e2a,0x463c34];
    if(t<1.45)return [mix(pardo,oliva,r*.8),0x88745a];
    const f=sm(2.35,2.85,t),peito=sm(5.53,7.52,k)*sm(1.39,1.8,t);
    return [mix(mix(ferrugem,branco,f),c(0xaea696),peito),
      mix(mix(c(0xd38c53),branco,f),c(0xd4cbbc),peito)];},
  olho:{p:[818,150],r:.34,anel:1.28,anelFundo:.35,fundo:.41,pele:0xe7a437,borda:0xb87c24,iris:[0x281611,0x503126],palpebra:0xc08e37},
  bico:{cima:[867,148],boca:[845,165],baixo:[867,173],ponta:[934,168],curva:2.1,gancho:.035,cor:(x,h,sup)=>sup?mix(c(0x544333),c(0x927547),x):mix(c(0xf6b32b),c(0xae6c22),.15*x),dentro:0xe2a047},
  asa:{punho:[688,285],ponta:[290,342],maior:0x776047,media:0x80694e,menor:0x79654d,forro:0xc27c42,maiorP:0x685740},
  cauda:{base:[371,368],ponta:[55,453],larg:1.49,fechada:1.24,telha:.41,perfil:m=>1-.04*m*m},
  perna:{cor:[0x886e5c,0xbca08b],calcao:0xb57d56,unha:0x564236,incl:16},anda:{pula:true,dur:.31,larg:3.1,ergue:1.25},
  pintas:{primaria:orla(0x473c31,0x59493c,0x806a51,.17),secundaria:orla(0x4f4436,0x645242,0x8b7459,.26),terciaria:orla(0x564534,0x67533f,0x8c7457,.29),retriz:orla(0x473c32,0x5a4c3b,0x726049,.2),coberta:rampa(.71,.17)},
  mov:{hz:10,amp:57,meio:11,cauda:6},canto:{dur:2.9,incl:4,s:[[.32,.54,.63],[.61,.87,1],[1.14,1.29,.9],[1.34,1.5,.86],[2.05,2.34,.88]]},
  ficha:{comprimento:'cerca de 22 cm',peso:'cerca de 60 g',asa:'109 mm',bico:'22 mm',cauda:'87 mm',tarso:'32 mm'}
});
