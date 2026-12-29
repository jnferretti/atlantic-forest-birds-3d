// Macho adulto. Perfil, medidas e tempos de movimento estimados.
import {molde,c,mix,orla,rampa} from '../gerador/molde.mjs';
const preto=c(0x12141b),azul=c(0x367ac5),claro=c(0x64a5e1);
export default molde({
  chave:'tangara',nome:'Tangará',cientifico:'Chiroxiphia caudata',semente:401,px:65,pe:[555,526],
  medidas:{asa:67,sec:56,cauda:65,tarso:17,bicoLarg:6.6,bicoAlt:4.9},
  D:[[278,364],[316,333],[353,312],[388,289],[425,269],[462,249],[498,228],[533,207],[557,188],[574,164],[590,143],[611,127],[643,118],[676,118],[707,127],[736,149]],
  V:[[292,400],[341,416],[387,425],[431,432],[472,437],[515,436],[561,423],[606,401],[646,369],[678,327],[698,282],[707,246],[717,222],[725,205],[730,192],[736,184]],
  gordo:.98,testa:.93,
  cor:({k,t,x,y,r})=>{
    if(k>9.4&&t<.84&&x<704&&y<154)return {cor:0xc71c16,ponta:0xf1361a,lift:.115,L:1.22};
    if(k>8.7-.4*Math.cos(t)||k<1&&t>1.7)return [preto,0x1b1e25];
    if(t<1.3&&k>3.1&&k<7.8)return [0x162034,0x202e49];
    return [mix(azul,claro,r*.32),claro];},
  olho:{p:[685,167],r:.275,iris:[0x351e14,0x62372a],pele:0x141318,palpebra:0x17181e},
  bico:{cima:[736,149],boca:[727,170],baixo:[735,184],ponta:[791,177],w:.59,curva:2,gancho:.052,cor:(x,h)=>mix(c(0x181922),c(0x3a3b44),h*.5)},
  asa:{punho:[636,328],ponta:[258,405],maior:0x141924,media:0x151b28,menor:0x192332,forro:0x303443},
  // Apenas as duas retrizes centrais se projetam além do leque.
  cauda:{base:[358,367],ponta:[38,451],larg:.66,perfil:m=>m===0?1:.68-.048*m*m},
  perna:{cor:[0x9e5731,0xe7a561],calcao:0x325f92,unha:0x613b2b},
  pintas:{primaria:orla(0x101115,0x1b1c22,0x2b303d,.12),secundaria:orla(0x111317,0x191b23,0x222b41,.21),terciaria:orla(0x13141c,0x1d1f25,0x2b3851,.23),retriz:orla(0x101118,0x161720,0x222434,.12),coberta:rampa(.64)},
  mov:{hz:16,amp:65,cauda:7,meio:14},canto:{dur:1.8,incl:5,s:[[.28,.39,.66],[.51,.67,1],[1.12,1.28,.84]]},
  ficha:{comprimento:'cerca de 13 cm',peso:'cerca de 25 g',asa:'67 mm',bico:'11 mm',cauda:'65 mm',tarso:'17 mm'}
});
