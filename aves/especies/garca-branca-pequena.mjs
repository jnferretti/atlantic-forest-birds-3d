// Proporções e tempos estimados para adultos. Coordenadas e comprimentos em cm.
import base from './garca-branca-grande.mjs';
import {c,sm,mix,lisa} from '../gerador/molde.mjs';

// Reutiliza as articulações e a disposição das rémiges de Ardea.
export function ardeideo(o){
  const {asa,tarso,cauda,bico,cabeca:h,perfil,largura:w}=o;
  const f=asa/base.asa.comp, G=base.perna, B=base.bico, escala=a=>a.map(v=>v*f);
  const corpo=perfil||base.corpo.map(([z,y,v,u,r],i)=>{
    const a=sm(16,19,i),altura=y=>y*f+(tarso-14.2*f)*(1+sm(1,5,i))+o.pescoco*sm(8,18,i);
    return [z*f,altura(y),v*f,altura(u),r*(f*w*(1-a)+h*a)];
  });
  const [z,y]=corpo.at(-1), [bz,by]=base.corpo.at(-1);
  const ponto=(x,v)=>[z+(x-bz)*bico/10.73,y+(v-by)*o.alturaBico];
  const mandibula=a=>a.map(([x,v,u,r])=>[...ponto(x,v),ponto(x,u)[1],r*o.largBico]);
  const pena=(k,t,p,j)=>{
    const a=base.pluma(k,t,p,j),s=f+(h-f)*sm(16,19,k);
    if(!a.L)return {...a,cor:c(o.loro),W:a.W*h};
    const b=o.pena(k,t,j);
    return {...a,cor:c(b.cor),ponta:c(b.ponta??b.cor),L:a.L*s*(b.L??1),W:a.W*s*(b.W??1),
      sobre:a.sobre*f,lift:b.lift??a.lift,cel:b.cel??a.cel};
  };
  const q=o.dedo/7.4,r=o.raio/.42;
  const cm=x=>String(+x.toFixed(1)).replace('.',',')+' cm';
  return {...base,chave:o.chave,nome:o.nome,cientifico:o.cientifico,semente:o.semente,
    corpo,pluma:pena,claro:o.claro??.82,rabada:60*f,
    asa:{...base.asa,comp:asa,dir:o.dir,punho:o.punho,xPonta:2.2*f*w,largP:3.9*f,largS:5.4*f,largT:6*f,
      corMenor:c(o.asaCor),corForro:c(o.forro)},
    cauda:{...base.cauda,dir:o.dirCauda,base:o.baseCauda,comp:cauda,larg:2.9*f,telha:.1*f},
    bico:{...B,charneira:ponto(...B.charneira),sup:mandibula(B.sup),inf:mandibula(B.inf),cor:o.corBico,
      narina:{...B.narina,r:.19*h},boca:x=>mix(c(0xb87962),c(0x613d34),x)},
    olho:{...base.olho,r:o.olho,cIris1:c(o.iris[0]),cIris2:c(o.iris[1]),cAnelPele:c(o.loro),cPalpebra:c(o.loro)},
    perna:{...G,x:2.1*f*w,calX:.15*f,cal:[o.cal,Math.sqrt(tarso**2-o.cal**2)+.28*r],joelho:o.joelho,
      penas:o.penas,coxaR:1.9*f*w,tarsoR:o.raio,coxaL:3*f,corCoxa:c(o.coxa),cor:o.perna,corDedo:o.corDedo,dedo:{r:.32*r},
      dedos:G.dedos.map(d=>({...d,c:d.c*q,r:d.r*r*1.22,dx:d.dx*q,dz:d.dz*q,unha:d.unha*q}))},
    pintas:{primaria:o.reme,secundaria:o.reme,terciaria:o.tercia,retriz:o.retriz,coberta:o.coberta},
    canto:o.canto,mov:o.mov,anda:o.anda,
    come:{dur:o.bote.at(-1)[0],q:o.bote.map(([t,inclina=0,yaw=0,pitch=0,sobe=0,estica=0,avanca=0,bico=0])=>
      [t,{inclina,cab:[yaw,pitch,0],sobe,estica,avanca,bico}])},
    ficha:{comprimento:'cerca de '+cm(o.comp),peso:'cerca de '+o.peso+' g',asa:cm(asa),bico:cm(bico),cauda:cm(cauda),tarso:cm(tarso)}
  };
}
// Egretta em repouso: tronco oblíquo, peito cheio e curva cervical em S.
// Somente o trecho acima do peito se estende quando a ave fica alerta.
export function perfilEgretta(escala,extensao){
  return [
    [-12.3,15.8,-11.7,15.2,.55],[-11.3,19.2,-9.1,15.9,1.8],[-9.2,22.4,-6.1,16.6,2.95],
    [-6.9,25.3,-2.9,17.8,3.85],[-4.3,27.3,.6,19,4.25],[-1.6,28.9,4.1,20.5,4.15],
    [1.2,29.8,6.8,22.8,3.5],[3.5,29.9,8.7,25.2,2.8],[5.6,29.7,9.5,27.9,2.05],
    [6.7,30.5,9.9,30.4,1.43],[6.6,31.7,9.65,32.5,1.18],[6,32.8,8.9,34.2,1.04],
    [5,33.7,7.8,35.4,1],[3.9,34.7,6.5,36.4,.99],[3,35.8,5.8,37.2,.98],
    [2.5,37.1,5.3,38,1],[2.4,38.4,5.3,38.7,1.02],[2.65,39.8,5.8,39.2,1.07],
    [3.3,41.15,6.5,39.7,1.12],[4.45,42.1,7.45,39.9,1.2],[6,42.55,8.5,39.75,1.19],
    [7.65,42.45,9.3,39.85,1.01],[9,41.95,9.7,40.05,.82],[9.9,41.35,10,40.05,.61]
  ].map(([z,y,v,u,r],i)=>{
    const s=extensao*sm(9,18,i);
    return [(z+s*.37)*escala,(y+s)*escala,(v+s*.37)*escala,(u+s)*escala,r*escala];
  });
}
const branco=lisa(0xe3e6e6,0xfffef9);
export default ardeideo({
  chave:'garca-branca-pequena',nome:'Garça-branca-pequena',cientifico:'Egretta thula',semente:173,
  comp:58,peso:370,asa:25,tarso:9.6,cauda:9,bico:7.9,alturaBico:.64,largBico:.63,cabeca:.72,largura:1.03,pescoco:-1.2,
  perfil:perfilEgretta(1,1.9),
  dir:[-.796,-.6053],punho:[5.6,27.25],baseCauda:[-6.6,18.7],dirCauda:[-.834,-.552],
  claro:.92,asaCor:0xfafaf5,forro:0xe9ebea,coxa:0xf0f1ef,reme:branco,tercia:branco,retriz:branco,coberta:branco,
  pena:(k,t)=>k>16&&k<19.5&&t<.85?{cor:0xfafaf6,L:1.8,W:.64,lift:.14,cel:'solta1'}:
    {cor:t>2?0xe6e9e9:0xf2f3ef,ponta:0xfdfcf7,L:k<7&&t<1?1.22:1},
  loro:0xefbd23,olho:.44,iris:[0xd4aa23,0xffe261],corBico:(x,h,s)=>mix(c(0x15171b),c(0x424346),s?h*.42:.55*(1-x)),
  cal:-.55,joelho:[.35,22,1.65],penas:.46,dedo:5.3,raio:.27,
  corDedo:()=>c(0xffd020),
  perna:(u,n)=>u>.92?c(0xf3be24):c(0x202126),
  canto:{dur:1.55,incl:9,s:[[.14,.4,1],[.52,.75,.82],[.9,1.19,.9]]},
  mov:{incl:38,cab:-41,cauda:4,amp:42,meio:9,hz:3.65,flaps:4,ciclos:4,leque:2},
  anda:{dur:1.04,larg:11,apoio:.59,ergue:4.4,baixa:1.7,cabeca:2.5,incl:17,joelho:2,zc:1.4,rolo:44,dobra:48},
  bote:[[0],[.55,19,-14,4,-1,.15,1],[1,23,12,3,-1,.2,1],[1.48,32,6,0,-1.7,.3,1.3],
    [1.63,79,5,24,-7,1.45,3.5,13],[1.74,79,5,24,-7,1.4,3.5,1],[2.1,16,0,-16,-1,.2,0,2],[2.45,5,0,-25,0,.3,0,7],[3.1]]
});
