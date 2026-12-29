// Turdus rufiventris, adulto. Contorno traçado em foto CC0 do iNaturalist; medidas do AVONET.
import {molde,c,sm,mix,H,li,lisa,orla,barras,rampa} from '../gerador/molde.mjs';
const DORSO=c(0x7c6d59),DORSOP=c(0x8c7c66),CABECA=c(0x6d6152),LARANJA=c(0xd9782a),LARANJAP=c(0xe88a38),GARG=c(0xd8cdb8),RISCO=c(0x5f5344),PEITO=c(0x978671);
export default molde({
  chave:'sabia-laranjeira',nome:'Sabiá-laranjeira',cientifico:'Turdus rufiventris',semente:59,chao:true,px:35,pe:[615,520],
  medidas:{asa:115.5,sec:95,cauda:101.5,tarso:33.4,bicoLarg:5.3,bicoAlt:6.7},
  D:[[365,322],[410,285],[455,255],[500,228],[550,207],[605,190],[660,177],[710,168],[745,157],[770,142],[795,129],[825,124],[855,126],[880,133],[903,143],[917,151]],
  V:[[365,380],[420,385],[475,383],[530,385],[585,400],[640,403],[700,388],[755,355],[800,315],[828,278],[845,250],[860,228],[874,212],[888,202],[900,196],[908,190]],
  cor:({x,y,k,t,r,r2})=>{
    if(k>9.55&&t>2.08)return Math.sin(t*24+.44*k)+r2>.91?[RISCO,mix(RISCO,GARG,.43)]:GARG;
    if(k>9)return[mix(CABECA,DORSO,sm(11,9,k)),mix(DORSOP,CABECA,.4)];
    const lim=1.23+.24*sm(5.5,8,k);if(t<lim-.22)return[mix(DORSO,c(0x716351),r*.6),DORSOP];
    const f=sm(6.6,8.9,k+(r-.5)*.8),a=sm(lim-.22,lim+.38,t+.17*(r2-.5));return[mix(DORSO,mix(mix(LARANJA,c(0xcf6e24),r),PEITO,f),a),mix(DORSOP,mix(LARANJAP,PEITO,f),a)];},
  olho:{p:[872,178],r:.34,anel:1.34,anelFundo:.25,fundo:.35,livre:1.45,pele:0xf1ba29,borda:0xc38a18,iris:[0x2a150a,0x4a2812],palpebra:0xe2aa28},
  bico:{cima:[918,153],boca:[908,178],baixo:[908,190],ponta:[978,168],w:.56,curva:2.1,gonis:1.5,gancho:.02,cor:(x,h,sup)=>mix(mix(c(0xa68c44),c(0x8f8a52),h*.5),c(0xb0a048),sm(.4,1,x)*.7),dentro:0xe0a050},
  asa:{punho:[765,325],ponta:[345,318],maior:0x8d7a62,media:0x8a775f,menor:0x85735c,forro:0xe09a52,maiorP:0x7c6a55},
  cauda:{base:[380,355],ponta:[100,445],larg:1.84,fechada:1.28,perfil:m=>.97+.02*m*m},
  perna:{cor:[c(0x8a7664),c(0xb8a48e)],calcao:0xd88a3c,unha:0x4a4038},anda:{pula:true},
  pintas:{primaria:orla(0x4c4336,0x5a5041,0x8f7c62,.16),secundaria:orla(0x55493b,0x635747,0x927e64,.3),terciaria:orla(0x62553f,0x6f6150,0x948067,.3),retriz:orla(0x4d4438,0x5b5143,0x75664f,.2),coberta:rampa(.72,.2)},
  ficha:{comprimento:'cerca de 25 cm',peso:'cerca de 69 g',asa:'116 mm',bico:'25 mm',cauda:'102 mm',tarso:'33 mm'}
});
