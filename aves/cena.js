// Luz e galho do estúdio.
import * as THREE from 'three';
export function ambiente(rend,cena,{fundo=true}={}){
  const s=new THREE.Scene(),ceu=new THREE.Mesh(new THREE.SphereGeometry(10,48,24),new THREE.ShaderMaterial({side:THREE.BackSide,vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 d;float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5);}float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
    void main(){vec3 v=normalize(d);float y=v.y;vec3 c=mix(vec3(.30,.36,.20),vec3(.62,.70,.50),smoothstep(-.25,.25,y));c=mix(c,vec3(1.05,1.16,1.30),smoothstep(.12,.55,y));c=mix(c,vec3(.16,.13,.09),smoothstep(-.1,-.7,y));
    float m=n(v*5.)*.6+n(v*11.)*.4;c*=mix(1.,.45+1.1*m,smoothstep(.5,.1,abs(y-.05)));vec3 L=normalize(vec3(.55,.72,.62));c+=vec3(9.,8.2,6.8)*pow(max(dot(v,L),0.),60.);c+=vec3(1.1,1.2,1.4)*pow(max(dot(v,normalize(vec3(-.8,.35,-.5))),0.),10.);gl_FragColor=vec4(c,1.);}`}));s.add(ceu);
  const pm=new THREE.PMREMGenerator(rend),env=pm.fromScene(s,.02).texture;cena.environment=env;cena.environmentIntensity=.85;if(fundo)cena.background=new THREE.Color(0xb9c4a8);
  const sol=new THREE.DirectionalLight(0xfff0d8,2.9);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);sol.shadow.radius=3;sol.shadow.bias=-.0004;sol.shadow.normalBias=.0012;cena.add(sol,sol.target);
  const contra=new THREE.DirectionalLight(0xcfe0ff,1.1);contra.position.set(-.6,.5,-.8);cena.add(contra);
  return{sol,contra,env,enquadra(r,p=new THREE.Vector3(0,.05,0)){sol.target.position.copy(p);sol.position.copy(p).add(new THREE.Vector3(.55,.85,.62).multiplyScalar(r*4));const c=sol.shadow.camera;c.left=c.bottom=-r;c.right=c.top=r;c.near=r;c.far=r*8;c.updateProjectionMatrix();}};
}
const H=(a,b=0)=>{const x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x);},N=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return(H(i,j)*(1-u)+H(i+1,j)*u)*(1-v)+(H(i,j+1)*(1-u)+H(i+1,j+1)*u)*v;};
// Um único mapa de casca, com bordas periódicas em torno do galho.
let casca;
function texturaCasca(){
  if(casca)return casca;
  const n=256,data=new Uint8Array(n*n*4);
  function ruido(x,y,a,b){
    const i=Math.floor(x*a),j=Math.floor(y*b),u=x*a-i,v=y*b-j;
    const h=(p,q)=>H((p+a)%a,(q+b)%b);
    return (h(i,j)*(1-u)+h(i+1,j)*u)*(1-v)+(h(i,j+1)*(1-u)+h(i+1,j+1)*u)*v;
  }
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const x=i/n,y=j/n,k=(j*n+i)*4;
    const grao=H(i,j),fundo=ruido(x,y,7,9);
    const v=y+.045*fundo+.012*ruido(x,y,21,24)+.004*grao;
    const fissura=Math.abs(ruido(x,v,12,42)-.5);
    const placa=ruido(x,v,26,56),pinta=ruido(x,y,40,44);
    const liquen=THREE.MathUtils.smoothstep(.58*fundo+.32*pinta+.1*grao,.59,.72);
    const l=.52+.36*placa+.38*grao+.29*pinta-.50*Math.exp(-fissura*17);
    data[k]=Math.min(255,182*l+12*liquen);
    data[k+1]=Math.min(255,178*l+109*liquen);
    data[k+2]=Math.min(255,165*l+74*liquen);data[k+3]=255;
  }
  casca=new THREE.DataTexture(data,n,n);
  casca.wrapS=casca.wrapT=THREE.RepeatWrapping;
  casca.magFilter=THREE.LinearFilter;casca.minFilter=THREE.LinearMipmapLinearFilter;
  casca.generateMipmaps=true;casca.needsUpdate=true;
  return casca;
}
export function galho(r,comp=r*46,tronco=false){ // eixo X, topo em y=0 no trecho onde a ave pousa
  const nx=260,na=tronco?104:40,p=[],c=[],uv=[],ix=[],k=r/.0075;for(let i=0;i<=nx;i++)for(let j=0;j<=na;j++){const u=i/nx-.5,x=u*comp,a=j/na*Math.PI*2,aa=j%na,dist=Math.abs(x)/r,calmo=Math.min(1,Math.max(0,(dist-3.5)/5)),fend=Math.pow(Math.abs(N(aa*.55+3*N(x/r*.4,2),x/r*.35)*2-1),.6),no=Math.exp(-(((x/r-9.5)/1.3)**2))*.35+Math.exp(-(((x/r+12)/1.1)**2))*.28;
      const R=(i===0||i===nx?0:1)*r*(1-.10*u*2+calmo*(.10*(N(x/r*.6,aa*.3)-.5)+no)-.05*(1-fend)*(calmo*.7+.3)),yy=calmo*r*(.9*Math.sin(x/r*.16)*.6),mv=N(x/r*.9+9,3+2.2*Math.cos(a))*.65+N(x/r*2.6,5+3*Math.sin(a))*.35,mus=Math.max(0,mv-.5)*Math.max(0,Math.sin(a)+.35)*2.4*calmo;
      // Fissuras longitudinais e manchas de líquen nos troncos de escalada.
      const sulco=tronco?N(aa*.71+N(x/r*.85,aa*.08)*1.8,x/r*.55):.5;
      const relevo=tronco?R*(sulco-.5)*.035:0;
      p.push(x,-r+Math.sin(a)*(R+relevo+mus*r*.12)+yy,Math.cos(a)*(R+relevo+mus*r*.12));const b=(.5+.5*fend)*(tronco?.78+.42*sulco:1),t=[.23*b+.05*N(x/r*5,aa*.7),.165*b+.04*N(x/r*5,aa),.115*b+.03*N(x/r*5,aa)],q=Math.min(1,mus*2.2),lq=N(x/r*1.6+40,7+2.5*Math.cos(a+1))*.6+N(x/r*4,9+4*Math.sin(a))*.4,liq=Math.min(1,Math.max(0,(lq-.6)*9))*.32*calmo;c.push(t[0]*(1-q)+.12*q+liq*.35,t[1]*(1-q)+.17*q+liq*.40,t[2]*(1-q)+.04*q+liq*.32);uv.push(u*comp/(6.283*r),j/na);}
  for(let i=0;i<nx;i++)for(let j=0;j<na;j++){const a=i*(na+1)+j,b=a+na+1;ix.push(a,b,a+1,a+1,b,b+1);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();
  const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,map:texturaCasca(),bumpMap:texturaCasca(),bumpScale:r*.5,roughness:.91,side:THREE.DoubleSide}));m.castShadow=m.receiveShadow=true;m.rotation.y=.12*0;return m;
}
// chão de gramado baixo para aves que andam no campo; topo da terra em y=0
export function chao(raio=1.1,n=15000,mata=false){
  const g=new THREE.Group(),terra=new THREE.Mesh(new THREE.CircleGeometry(raio,64).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:mata?0x58402a:0x475022,roughness:1}));terra.receiveShadow=true;g.add(terra);
  terra.material.onBeforeCompile=s=>{
    s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 solo=(vec4(-vViewPosition,1.)*viewMatrix).xz+cameraPosition.xz;
      float mancha=sin(41.*solo.x+sin(79.*solo.y))*cos(33.*solo.y-15.*solo.x);
      float grao=fract(sin(dot(floor(solo*800.),vec2(41.3,127.1)))*4358.3);
      diffuseColor.rgb*=.85+.27*mancha+.28*(grao-.5)+.15*sin(197.*solo.y+sin(153.*solo.x));
    `);
  };
  const f=new THREE.BufferGeometry();f.setAttribute('position',new THREE.Float32BufferAttribute([-.0016,0,0,.0016,0,0,-.0011,.016,.003,.0011,.016,.003,0,.030,.012],3));f.setAttribute('normal',new THREE.Float32BufferAttribute([0,.8,.6,0,.8,.6,0,.9,.4,0,.9,.4,0,1,.2],3));f.setIndex([0,1,2,2,1,3,2,3,4]);
  const m=new THREE.InstancedMesh(f,new THREE.MeshStandardMaterial({roughness:1,side:THREE.DoubleSide}),n),o=new THREE.Object3D(),c=new THREE.Color();let q=7;const r=()=>(q=q*16807%2147483647)/2147483647;
  for(let i=0;i<n;i++){const d=Math.pow(r(),.84)*raio,a=r()*6.283,e=.45+.75*r();o.position.set(Math.sin(a)*d,0,Math.cos(a)*d);o.rotation.set((r()-.5)*.7,r()*6.283,(r()-.5)*.7);o.scale.set(1,e*Math.min(.64,.22+d*.85),1);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,c.setHSL((mata?.065:.18)+.07*r(),.36+.17*r(),.055+.095*r()));}
  // A raiz permanece imóvel. Uma mesma rajada percorre as instâncias.
  const tempo=g.userData.tempo={value:0};
  m.material.onBeforeCompile=s=>{
    s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',`
      #include <normal_fragment_begin>
      if(!gl_FrontFacing)normal=-normal;
    `);
    s.uniforms.tempo=tempo;
    s.vertexShader='uniform float tempo;\n'+s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec2 p=instanceMatrix[3].xz;
      float vento=sin(11.*p.x+5.*p.y-tempo*2.)+.35*sin(22.*p.y+tempo*3.);
      transformed.x+=position.y*position.y*vento*6.;
    `);
  };
  m.receiveShadow=true;g.add(m);return g;
}

// Quatro ambientes em uma única textura. A margem evita sangramento nos mipmaps.
export function fundoNatural(){
  const atlas=new THREE.TextureLoader().load(new URL('./fundos.webp',import.meta.url).href);
  atlas.colorSpace=THREE.SRGBColorSpace;
  return (indice,aspecto)=>{
    const w=.488*Math.min(1,aspecto),h=.488*Math.min(1,1/aspecto);
    atlas.repeat.set(w,h);
    atlas.offset.set(.25+.5*(indice%2)-w/2,.75-.5*Math.floor(indice/2)-h/2);
    return atlas;
  };
}

// Lâmina rasa com ondulações nas normais e sombras dos pés.
export function baixio(esc){
  const tempo={value:0};
  const m=new THREE.MeshStandardMaterial({color:0x31351b,roughness:.37,transparent:true,opacity:.68,depthWrite:false});
  m.onBeforeCompile=s=>{
    s.uniforms.tempo=tempo;
    s.uniforms.escala={value:esc};
    s.fragmentShader='uniform float escala;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
      diffuseColor.a*=1.-smoothstep(.82,1.28,length(vViewPosition)/escala);
      #include <opaque_fragment>
    `);
    s.fragmentShader='uniform float tempo;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      vec2 p=(vec4(-vViewPosition,1.)*viewMatrix).xz;
      p+=.024*sin(p.yx*8.+tempo*.41)+.011*cos(p*19.+tempo*.62);
      vec2 ondas=vec2(sin(53.*p.x+14.*p.y+tempo*1.4),cos(81.*p.y+23.*p.x-tempo*1.8));
      ondas+=.38*sin(142.*p.yx+24.*p.xy+tempo);
      normal=normalize(normal+mat3(viewMatrix)*vec3(ondas.x,0.,ondas.y)*.063);
    `);
  };
  const agua=new THREE.Mesh(new THREE.CircleGeometry(6*esc,80).rotateX(-Math.PI/2),m);
  // Elevar a superfície sem deslocar a origem usada no pouso.
  agua.geometry.translate(0,.009*esc,0);agua.receiveShadow=true;agua.userData.tempo=tempo;
  return agua;
}
