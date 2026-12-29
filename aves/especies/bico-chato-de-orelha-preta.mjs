// Adulto. Perfil original e medidas estimadas.
import {molde,c,s,sm,mix,orla} from '../gerador/molde.mjs';
const cinza=c(0x777c72),oliva=c(0x747d3e),creme=c(0xeae5bc),enxofre=c(0xebe167);
export default molde({
  chave:'bico-chato-de-orelha-preta',nome:'Bico-chato-de-orelha-preta',cientifico:'Tolmomyias sulphurescens',
  semente:634,px:73,pe:[522,523],gordo:.91,testa:1.02,peitoral:.57,escapular:.69,jeito:'tirano',ruidoPerfil:.14,
  medidas:{asa:65,sec:51,cauda:55,tarso:16,bicoLarg:8.7,bicoAlt:4.3},
  D:[[232,314],[264,288],[307,264],[357,232],[408,207],[452,188],[497,171],[523,163],[543,149],[562,123],[596,99],[629,83],[672,75],[712,80],[748,96],[779,125]],
  V:[[240,348],[284,375],[333,398],[391,416],[443,425],[495,421],[549,408],[607,378],[656,340],[682,294],[698,250],[709,220],[724,198],[743,182],[762,165],[779,157]],
  cor:({x,y,k,t,r})=>{
    if(k>8.7&&y<237-.32*(x-644)){
      if(y>120&&y<152&&x>690)return [0xb2b49b,0xcecfac];
      if(y>126&&y<167&&x>599&&x<687&&t>1.17)return [0x333734,0x4e5047];
      if(t<2.12)return [cinza,0x8d9081];
      return [0xbaba94,0xd5d1a4];
    }
    if(t<1.49)return [mix(oliva,cinza,sm(7,9,k)),0x899454];
    return [mix(enxofre,c(0xc2bf88),sm(4,8,k+.5*r)),mix(c(0xffef81),creme,sm(4,9,k))];
  },
  olho:{p:[705,135],r:.275,iris:[0x979c8d,0xe0e2d5],pupila:.47,anel:1.18,pele:0xc5c7ad,borda:0x494e48,palpebra:0xc6c9b4},
  bico:{cima:[779,125],boca:[747,143],baixo:[779,157],ponta:[885,151],altura:.77,w:.73,alto:.56,quina:.59,curva:2.14,gonis:1.45,fina:3.05,fio:.79,gancho:.055,cor:(x,h,sup)=>sup?mix(c(0x171617),c(0x373735),.65*h):mix(c(0xe3d4a9),c(0x766b4a),sm(.75,1,x))},
  asa:{punho:[642,303],ponta:[196,374],maior:0xffffff,media:0xfaf8db,menor:0x85894a,maiorP:0x9d9e63,forro:0xcac784},
  cauda:{base:[272,318],ponta:[41,393],perfil:m=>.97+.03*m*m,larg:.68},
  perna:{cor:[0x484948,0x868583],calcao:0xb6ad69,unha:0x363433,incl:41,grosso:.91,dedos:.97},
  pintas:{primaria:orla(0x262626,0x414139,0x9f9c57,.16),secundaria:orla(0x292923,0x3c3a31,0x98985f,.14),terciaria:orla(0x272720,0x46453a,0xb6b376,.17,{ponta:.06}),retriz:orla(0x313127,0x47453a,0x7b7a47,.16),coberta:(q,x,r)=>mix(s(0x575c42),s(0xbdb779),sm(.83,.97,x+.04*r))},
  mov:{hz:13.7,amp:61,meio:9,cauda:2},canto:{dur:2.1,incl:6,s:[[.21,.36,.8],[.75,1.02,1],[1.48,1.76,.91]]},
  ficha:{comprimento:'cerca de 14 cm',asa:'65 mm',cauda:'55 mm',tarso:'16 mm',bico:'15 mm'}
});
