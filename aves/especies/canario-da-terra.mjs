// Sicalis flaveola, macho adulto. Contorno traçado em foto CC0 do iNaturalist; medidas do AVONET.
import {molde,c,sm,mix,H,li,lisa,orla,barras,rampa} from '../gerador/molde.mjs';
const OURO=c(0xffc61c),BARRIGA=c(0xffce1e),COROA=c(0xfb8a10),COSTAS=c(0xb7a41c),COSTASP=c(0xd2be2c),RISCO=c(0x6d6418);
export default molde({
  chave:'canario-da-terra',nome:'Canário-da-terra',cientifico:'Sicalis flaveola',semente:31,testa:.79,gordo:.79,pena:.98,queixo:.42,chao:true,px:60,pe:[590,770],
  medidas:{asa:69.5,sec:55.8,cauda:53.4,tarso:19.5,bicoLarg:5.4,bicoAlt:7},
  D:[[300,455],[345,432],[395,405],[445,378],[495,350],[545,325],[585,310],[615,298],[635,270],[655,232],[685,198],[725,174],[775,163],[822,168],[850,181],[866,192]],
  V:[[305,508],[350,533],[402,556],[455,588],[520,612],[600,617],[680,600],[750,535],[791,490],[816,425],[816,360],[813,329],[827,299],[846,284],[858,268],[868,250]],
  cor:({x,y,k,t,r,r2})=>{
    if(k>8.6){const f=sm(228,186,y+(x<760?(760-x)*.35:0))*sm(690,735,x);return mix(OURO,COROA,f);}
    if(t<1.25-.25*sm(6.5,8.6,k)){const f=sm(7,8.6,k);if(k<1.5)return[c(0xb0a020),c(0xcab82a)];return[mix(r2>.59?RISCO:COSTAS,OURO,f),mix(r2>.59?c(0x77691d):COSTASP,OURO,f)];}
    if(k>2.2&&k<7.4&&t<2.22&&r2>.78)return {cor:c(0x89741a),ponta:COSTAS,W:.43,L:.86};
    return mix(BARRIGA,c(0xf4c21c),r*.4);},
  olho:{p:[817,234],r:.27,pele:0x3a3010,borda:0x1a1608,palpebra:0xc99a18},
  bico:{cima:[868,192],boca:[858,247],baixo:[872,262],ponta:[924,232],w:.52,curva:1.5,gonis:1.4,fina:1.6,cor:(x,h,sup)=>sup?mix(c(0x4a4038),c(0x6e6257),h*.4):mix(c(0xc79a58),c(0x8e7350),x)},
  asa:{punho:[700,440],ponta:[305,436],maior:0xd8c42a,maiorP:0x9c9426,media:0xc9b628,menor:0xc2ae24,forro:0xf0d050},
  cauda:{base:[330,482],ponta:[50,535],larg:1.07,fechada:1.56,perfil:m=>.955+.045*m*m},
  perna:{cor:[c(0xa07c68),c(0xc9a48c)],calcao:0xf2be1c,unha:0x5a463c},anda:{pula:true},densidade:.64,
  pintas:{primaria:orla(0x2f2c1c,0x3f3b24,0xd2bd2a,.14),secundaria:orla(0x37331e,0x474224,0xcdb82a,.30),terciaria:orla(0x4a4422,0x5a5228,0xd0bb30,.34),retriz:orla(0x3a3620,0x4a4526,0xd6c02c,.24),coberta:rampa(.45,.45)},
  ficha:{comprimento:'cerca de 13,5 cm',peso:'cerca de 17 g',asa:'70 mm',bico:'11 mm',cauda:'53 mm',tarso:'20 mm'}
});
