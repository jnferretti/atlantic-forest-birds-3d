// Adulto de flancos ferrugíneos. Perfil, medidas e tempos estimados.
import {molde,c,mix,sm,orla,rampa} from '../gerador/molde.mjs';
const pardo=c(0x685641),oliva=c(0x786b50),branco=c(0xf3ece0),ferrugem=c(0xbb6e39);
export default molde({
  chave:'sabia-coleira',nome:'Sabiá-coleira',cientifico:'Turdus albicollis',semente:419,chao:true,px:38,pe:[562,538],
  medidas:{asa:109,sec:89,cauda:87,tarso:32,bicoLarg:5.5,bicoAlt:6.4},
  D:[[316,349],[362,313],[407,281],[454,250],[502,225],[550,205],[603,189],[650,173],[689,153],[719,132],[746,116],[779,108],[808,110],[834,119],[852,133],[867,148]],
  V:[[320,402],[378,408],[431,406],[486,409],[539,417],[598,420],[649,403],[698,369],[742,331],[771,288],[786,250],[801,225],[819,207],[838,189],[852,180],[867,173]],
  ruidoPerfil:.17,cor:({k,t,r,r2})=>{
    if(k>8.13&&t>2.07){
      if(k<8.93)return [branco,0xf8f5ed];
      if(k<9.51)return [0x332b25,0x473d32];
      return Math.cos(20*t+.64*k)>.37+r2*.25?[0x43372d,0x746555]:[0xe2dbca,branco];}
    if(k>9||t<1.4)return [mix(pardo,oliva,r*.8),k>9?0x75614c:0x88745a];
    if(k>6.25)return [0x918477,0xaea295];
    const f=sm(1.8,2.62,t);
    return [mix(ferrugem,branco,f),mix(c(0xd38c53),branco,f)];},
  olho:{p:[818,150],r:.34,anel:1.28,anelFundo:.35,fundo:.41,pele:0xe7a437,borda:0xb87c24,iris:[0x281611,0x503126],palpebra:0xc08e37},
  bico:{cima:[867,148],boca:[845,165],baixo:[867,173],ponta:[934,168],curva:2.1,gancho:.035,cor:(x,h,sup)=>mix(c(0xf6b32b),c(0xae6c22),sup?.46*h+.19*x:.15*x),dentro:0xe2a047},
  asa:{punho:[706,320],ponta:[291,363],maior:0x776047,media:0x80694e,menor:0x79654d,forro:0xc27c42,maiorP:0x685740},
  cauda:{base:[371,368],ponta:[55,453],perfil:m=>1-.04*m*m},
  perna:{cor:[0x886e5c,0xbca08b],calcao:0xb57d56,unha:0x564236,incl:16},anda:{pula:true,dur:.31,larg:3.1,ergue:1.25},
  pintas:{primaria:orla(0x473c31,0x59493c,0x806a51,.17),secundaria:orla(0x4f4436,0x645242,0x8b7459,.26),terciaria:orla(0x564534,0x67533f,0x8c7457,.29),retriz:orla(0x473c32,0x5a4c3b,0x726049,.2),coberta:rampa(.71,.17)},
  mov:{hz:10,amp:57,meio:11,cauda:6},canto:{dur:2.9,incl:4,s:[[.32,.54,.63],[.61,.87,1],[1.14,1.29,.9],[1.34,1.5,.86],[2.05,2.34,.88]]},
  ficha:{comprimento:'cerca de 22 cm',peso:'cerca de 60 g',asa:'109 mm',bico:'22 mm',cauda:'87 mm',tarso:'32 mm'}
});
