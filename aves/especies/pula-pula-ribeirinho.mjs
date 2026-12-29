// Adulto da forma nominal. Perfil esquemático, medidas e ritmos estimados.
import {molde,c,mix,sm,orla,rampa} from '../gerador/molde.mjs';
const oliva=c(0x686238),musgo=c(0x827947),creme=c(0xe3d7b7),marfim=c(0xf7f3e5);
const olhoEscuro=c(0x282422),cinza=c(0x555755);
export default molde({
  chave:'pula-pula-ribeirinho',nome:'Pula-pula-ribeirinho',cientifico:'Myiothlypis rivularis',
  semente:224,chao:true,px:60,pe:[467,605],claro:.8,
  medidas:{asa:64,sec:54,cauda:56,tarso:23,bicoLarg:3.7,bicoAlt:3.6},
  D:[[243,322],[275,291],[311,263],[348,241],[387,222],[428,205],[470,189],[509,171],[538,147],[560,118],[588,95],[621,81],[658,82],[691,94],[716,113],[734,135]],
  V:[[253,375],[296,400],[346,421],[400,436],[456,439],[512,431],[568,408],[613,374],[650,330],[670,280],[681,234],[692,203],[709,187],[720,173],[728,165],[734,157]],
  cor:({x,y,k,t,r})=>{
    if(k>8.35&&x>538){
      const linha=143+.00095*(x-671)**2;
      if(t<.52||y<linha-34)return [cinza,c(0x6b6b65)];
      if(y<linha-27)return olhoEscuro;
      if(y<linha-8)return [creme,marfim];
      if(y<linha+8)return olhoEscuro;
      if(y<linha+22&&x>643)return creme;
      if(t<2.23&&y<linha+57)return [oliva,mix(musgo,creme,.52*r)];
      return [creme,marfim];
    }
    const f=sm(1.28,2.24,t);
    return [mix(oliva,creme,f),mix(musgo,marfim,f)];
  },
  olho:{p:[671,143],r:.225,pele:0x302720,palpebra:0x514337},
  bico:{cima:[734,135],boca:[717,149],baixo:[734,157],ponta:[816,161],curva:1.55,gonis:1.2,fina:1.4,
    cor:(u,h,sup)=>mix(c(0x232222),c(0x99866d),sup?.13*h:.74*(1-u))},
  asa:{punho:[612,289],ponta:[237,362],maior:0x655f3e,media:0x746d41,menor:0x7c7649,forro:0xc6b890},
  cauda:{base:[268,348],ponta:[-32,391],perfil:m=>1-.105*m*m},
  perna:{cor:[c(0x976e50),c(0xd1a57d)],calcao:0xbcae83,unha:0x644e3e,grosso:.84},
  pintas:{primaria:orla(0x39352a,0x514831,0x817847,.13),secundaria:orla(0x49432f,0x554e35,0x807744,.2),
    terciaria:orla(0x514c32,0x69603e,0x8c8050,.18),retriz:orla(0x443f2e,0x625b39,0x797344,.2),coberta:rampa(.76)},
  anda:{dur:.27,larg:2.12,apoio:.6,ergue:.75,baixa:.27,cabeca:.38,incl:6,balanco:.72},
  mov:{hz:15,amp:57,meio:11,cauda:5,flaps:5,ciclos:6},canto:{incl:3,abre:.025},
  ficha:{comprimento:'≈ 14 cm',peso:'≈ 14 g',asa:'≈ 64 mm',bico:'≈ 14 mm',cauda:'≈ 56 mm',tarso:'≈ 23 mm'}
});
