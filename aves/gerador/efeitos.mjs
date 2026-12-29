// Ilustrações sonoras originais, sem amostras de campo.
// Execute com Node.js e FFmpeg. Os intervalos vêm dos perfis de animação.
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {readFileSync, writeFileSync} from 'node:fs'

const pasta = fileURLToPath(new URL('../sons/', import.meta.url))
const tempos = JSON.parse(readFileSync(pasta+'silabas.json'))
const taxa = 48000
const tons = {
  'guara': [283, 241],
  'tapicuru': [418, 366, 387],
  'sai-azul': [5910, 6430, 5020, 6080],
  'saira-militar': [4380, 4890, 4650, 5280, 4950, 4610],
  'sanhaco-de-encontro-azul': [2780,3350,2940,3650],
  'urubu-de-cabeca-vermelha': [180,140]
}
let seed = 471
function ruido() {
  seed = (Math.imul(seed,1664525)+1013904223)>>>0
  return seed/2147483648-1
}
const sen = ciclos => Math.sin(2*Math.PI*ciclos)

for (const [id, frequencias] of Object.entries(tons)) {
  const {canto:{dur,s}} = (await import('../especies/'+id+'.mjs')).default
  tempos[id] = {dur,s}
  const audio = new Float32Array(Math.round(taxa*dur))
  s.forEach(([inicio,fim,volume],n)=>{
    const hz = frequencias[n%frequencias.length]
    const grave = hz < 1000
    let fase=0, ar=0, anterior=0
    for(let i=Math.round(inicio*taxa); i<fim*taxa; i++) {
      const t = i/taxa-inicio, u = t/(fim-inicio)
      const arco = Math.sin(Math.PI*u)
      const envelope = Math.max(0,arco)**.66 * volume
      ar = ar*.93 + ruido()*.07
      const curva = grave ? .88+.22*arco-.08*u+.05*sen(t*32)+ar*.24
        : 1+.13*sen(u*.78)+.025*sen(42*t)+ar*.03+(n%2 ? .12 : -.12)*u
      fase += hz*curva/taxa
      const sopro = ruido()
      const voz = grave
        ? (.45*sen(fase)+.7*sen(2*fase)+sen(3*fase)+.62*sen(4*fase)+.42*sen(5*fase)+.2*sen(7*fase))*(.76+.22*sen(t*57)+ar)+.19*sopro
        : .8*sen(fase)+.09*sen(2*fase)+.035*(sopro-anterior)
      // O urubu produz um sopro rouco, sem linha tonal de canto.
      audio[i] += envelope*(id==='urubu-de-cabeca-vermelha' ? (sopro-ar)*(.76+.19*sen(29*t)) : voz)
      anterior=sopro
    }
  })
  // Reflexões curtas para suavizar a transição para o silêncio.
  for(let i=audio.length-1;i>0;i--) {
    for(const atraso of [807,1423,2227,3121,4613,6211])
      if(i>=atraso)audio[i]+=audio[i-atraso]*.105*Math.exp(-atraso/3600)
  }
  const pico=audio.reduce((m,x)=>Math.max(m,Math.abs(x)),0)
  for(let i=0;i<audio.length;i++) audio[i]*=(frequencias[0]<1000?.77:.24)/pico
  execFileSync('ffmpeg',['-v','error','-y','-f','f32le','-ar',String(taxa),'-ac','1','-i','-',
    '-b:a','128k','-metadata','title='+id+' — efeito sintético ilustrativo',
    '-metadata','artist=Garuva 3D','-metadata','copyright=CC BY 4.0',pasta+id+'.mp3'],{input:Buffer.from(audio.buffer)})
}
writeFileSync(pasta+'silabas.json',JSON.stringify(tempos))
