// Adulto da forma nominal. Perfil esquemático, medidas e ritmos estimados.
import {molde,c,mix,sm,orla,rampa} from '../gerador/molde.mjs';
const oliva=c(0x777b38),musgo=c(0x92984d),creme=c(0xe5debf),marfim=c(0xf7f3e5);
const olhoEscuro=c(0x443f33),cinza=c(0x606460);
export default molde({
  chave:'pula-pula-ribeirinho',nome:'Pula-pula-ribeirinho',cientifico:'Myiothlypis rivularis',
  semente:224,chao:true,px:60,pe:[467,605],claro:.8,tremido:.025,ruidoPerfil:.095,
  medidas:{asa:64,sec:54,cauda:56,tarso:23,bicoLarg:3.7,bicoAlt:3.6},
  D:[[243,322],[275,291],[311,263],[348,241],[387,222],[428,205],[470,189],[509,171],[538,147],[560,118],[588,95],[621,81],[658,82],[691,94],[716,113],[734,135]],
  V:[[253,375],[296,400],[346,421],[400,436],[456,439],[512,431],[568,408],[613,374],[650,330],[670,280],[681,234],[692,203],[709,187],[720,173],[728,165],[734,157]],
  cor:({x,y,k,t,r})=>{
    if(k>8.35&&x>538){
      const linha=143+.00095*(x-671)**2;
      if(t<.52||y<linha-24)return [cinza,c(0x6b6b65)];
      if(y<linha-20)return olhoEscuro;
      if(y<linha-9)return [c(0xe3dfce),creme];
      if(y<linha+6)return c(0x222529);
      if(y<linha+15&&x>655)return creme;
      if(t<2.23&&y<linha+57)return [mix(cinza,creme,.22),mix(cinza,creme,.45+.22*r)];
      return [creme,marfim];
    }
    if(k<1.8&&t<1.9)return {cor:0x858539,ponta:0xaaab41,L:1.22,W:1.15};
    const f=sm(1.21,2.04,t);
    return [mix(oliva,creme,f),mix(musgo,marfim,f)];
  },
  olho:{p:[671,143],r:.225,pele:0x302720,palpebra:0x514337},
  bico:{cima:[734,135],boca:[717,149],baixo:[734,157],ponta:[816,161],curva:1.55,gonis:1.2,fina:1.4,
    cor:(u,h,sup)=>mix(c(0x232222),c(0x99866d),sup?.13*h:.74*(1-u))},
  asa:{punho:[612,289],ponta:[237,362],maior:0x818231,media:0x8c9039,menor:0x898f40,forro:0xc6b890},
  cauda:{base:[286,334],ponta:[-32,283],larg:.97,fechada:1.18,telha:.39,perfil:m=>1-.088*m*m},
  perna:{cor:[c(0x976e50),c(0xd1a57d)],calcao:0xbcae83,unha:0x644e3e,grosso:.84},
  pintas:{primaria:orla(0x39352a,0x514831,0xb5a735,.13),secundaria:orla(0x49432f,0x554e35,0xa89f32,.2),
    terciaria:orla(0x514c32,0x69603e,0xa5a042,.18),retriz:orla(0x504f27,0x76732a,0xaaa53c,.21),coberta:rampa(.76)},
  anda:{dur:.27,larg:2.12,apoio:.6,ergue:.75,baixa:.27,cabeca:.38,incl:6,balanco:.72},
  mov:{hz:15,amp:57,meio:11,cauda:5,flaps:5,ciclos:6},canto:{incl:3,abre:.025},
  ficha:{comprimento:'≈ 14 cm',peso:'≈ 14 g',asa:'≈ 64 mm',bico:'≈ 14 mm',cauda:'≈ 56 mm',tarso:'≈ 23 mm'}
});
