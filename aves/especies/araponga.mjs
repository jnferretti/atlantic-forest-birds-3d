// Macho adulto. Perfil, medidas e tempos de movimento estimados.
import {molde,c,mix,sm,orla,rampa} from '../gerador/molde.mjs';
const branco=c(0xf4f4ef),sombra=c(0xd3d9da),turquesa=c(0x086a68);
export default molde({
  chave:'araponga',nome:'Araponga',cientifico:'Procnias nudicollis',semente:409,px:31,pe:[561,715],
  medidas:{asa:158,sec:126,cauda:94,tarso:29,bicoLarg:15,bicoAlt:9.5},
  D:[[308,614],[315,563],[325,510],[343,450],[368,392],[405,338],[442,292],[483,251],[513,214],[534,177],[552,142],[578,110],[619,93],[660,95],[693,108],[722,130]],
  V:[[345,644],[398,653],[453,648],[509,627],[560,599],[608,556],[647,503],[670,447],[685,391],[686,339],[688,288],[694,247],[700,217],[710,195],[718,176],[722,161]],
  gordo:.88,testa:.9,claro:.85,ruidoPerfil:.1,tremido:.05,
  cor:({x,y,t,k,r})=>{
    // A pele orbital encontra a garganta sob a mandíbula e afunila no peito.
    const orbita=Math.hypot((x-676)/46,(y-150)/31)-1;
    const curva=sm(148,206,y),base=sm(214,328,y);
    const borda=2.16-.48*curva+1.40*base;
    const garganta=Math.max((151-y)/30,(y-322)/52,borda-t,(644-12*curva+51*base-x)/38);
    const margem=sm(-.13,.14,Math.min(orbita,garganta)+.08*(r-.5));
    const luz=.08+.27*sm(1.2,2.8,t)+.18*r;
    const pena=mix(branco,sombra,luz);
    if(margem<1){
      const pele=mix(turquesa,c(0x46aaa2),.15+.34*r+.23*Math.sin(y*.14)**2);
      return {cor:mix(pele,pena,margem),L:margem*.68,W:.78};
    }
    return [pena,0xf9f9f5];},
  olho:{p:[671,146],r:.355,pele:0x148781,borda:0x255e57,iris:[0x281f18,0x463630],palpebra:0x16837d,anel:1.32},
  bico:{cima:[715,130],boca:[680,152],baixo:[713,161],ponta:[783,153],curva:2.35,w:.93,altura:1.15,gancho:.07,fina:1.95,cor:(x,h)=>mix(c(0x111214),c(0x424244),.45*h),dentro:0x343435},
  asa:{punho:[592,384],ponta:[254,735],maior:0xe6e8e8,media:0xf1f2ee,menor:0xf7f7f1,maiorP:0xe1e4e5,forro:0xe1e4e5,braco:branco},
  cauda:{base:[379,554],ponta:[243,809],perfil:m=>1-.07*m*m,fechada:1.2},
  perna:{cor:[0x584a3d,0x867460],calcao:0xe6e7e3,unha:0x665846,grosso:1.09,incl:45},
  pintas:{primaria:orla(0xc8cecf,0xe6e9e8,0xf5f6f3,.24),secundaria:orla(0xd2d7d9,0xe9ebe9,0xf7f7f4,.3),terciaria:orla(0xdce0df,0xf1f2f0,0xfafaf8,.34),retriz:orla(0xcfd4d6,0xeaecea,0xf8f8f6,.24),coberta:rampa(.87,.06)},
  mov:{hz:6.5,amp:53,meio:10,cauda:12,flaps:4,ciclos:5},canto:{dur:3.6,incl:-6,abre:.15,s:[[.49,.83,1],[2.42,2.76,.98]]},
  ficha:{comprimento:'cerca de 28 cm',peso:'cerca de 200 g',asa:'158 mm',bico:'21 mm',cauda:'94 mm',tarso:'29 mm'}
});
