# Guia dos modelos 3D

[Galeria](https://jnferretti.github.io/atlantic-forest-birds-3d/) · [Instalação](../README.md#rodar-a-galeria-localmente) · [Licenças](LICENSING.md) · [Créditos](CREDITOS.md)

## Espécies

Use a chave da tabela para carregar uma ave ou encontrar seu arquivo em [modelos](modelos/). A coluna de registros indica quantas ocorrências constam no [inventário de Garuva](../docs/aves/README.md). O total varia com o esforço de observação.

| Ave | Nome científico | Chave | Registros em Garuva | Pousa |
|---|---|---|---|---|
| Canário-da-terra | *Sicalis flaveola* | `canario-da-terra` | 58 | no chão |
| Tiê-preto | *Tachyphonus coronatus* | `tie-preto` | 57 | no galho |
| Bem-te-vi | *Pitangus sulphuratus* | `bem-te-vi` | 56 | no galho |
| Quero-quero | *Vanellus chilensis* | `quero-quero` | 52 | no chão |
| Urubu-preto | *Coragyps atratus* | `urubu-preto` | 51 | no chão |
| Sabiá-laranjeira | *Turdus rufiventris* | `sabia-laranjeira` | 47 | no chão |
| Saíra-sete-cores | *Tangara seledon* | `saira-sete-cores` | 46 | no galho |
| Bentevizinho-de-penacho-vermelho | *Myiozetetes similis* | `bentevizinho-de-penacho-vermelho` | 46 | no galho |
| Cambacica | *Coereba flaveola* | `cambacica` | 43 | no galho |
| Guaxe | *Cacicus haemorrhous* | `guaxe` | 42 | no galho |
| Periquito-verde | *Brotogeris tirica* | `periquito-verde` | 41 | no galho |
| Gavião-carijó | *Rupornis magnirostris* | `gaviao-carijo` | 40 | no galho |
| Gralha-azul | *Cyanocorax caeruleus* | `gralha-azul` | 39 | no galho |
| Rolinha-roxa | *Columbina talpacoti* | `rolinha-roxa` | 39 | no chão |
| Corruíra | *Troglodytes musculus* | `corruira` | 39 | no galho |
| Suiriri | *Tyrannus melancholicus* | `suiriri` | 38 | no galho |
| Tico-tico | *Zonotrichia capensis* | `tico-tico` | 34 | no chão |
| João-de-barro | *Furnarius rufus* | `joao-de-barro` | 29 | no chão |
| Tiê-sangue | *Ramphocelus bresilia* | `tie-sangue` | 29 | no galho |
| Lavadeira-mascarada | *Fluvicola nengeta* | `lavadeira-mascarada` | 26 | no chão |
| Asa-branca | *Patagioenas picazuro* | `asa-branca` | 25 | no chão |
| Sanhaço-cinzento | *Thraupis sayaca* | `sanhaco-cinzento` | 24 | no galho |
| Garça-branca-grande | *Ardea alba* | `garca-branca-grande` | 22 | no chão |
| Tucano-de-bico-verde | *Ramphastos dicolorus* | `tucano-de-bico-verde` | 21 | no galho |
| Pardal | *Passer domesticus* | `pardal` | 20 | no chão |

## Estrutura dos modelos

- Cada GLB reúne três níveis de detalhe que compartilham o mesmo esqueleto. As penas de voo têm ossos próprios.
- Todas as aves têm os movimentos `repouso`, `canto`, `voo`, `planeio`, `decolagem` e `pouso`. Aves que pousam no chão também têm `andar` e `comer`.
- A escala usa metros. A frente aponta para +Z e o eixo vertical é +Y. A origem fica entre os pés. O raio do poleiro está em `ave.dados.poleiro`. O valor zero indica pouso no chão.

## Uso com Three.js

O exemplo pressupõe uma cena iluminada, uma câmera e um renderizador já configurados. Copie os arquivos GLB para uma pasta servida em `/modelos/` ou ajuste `base` para a URL desejada, mantendo a barra final.

```js
import { carregarAve } from './aves/index.js'

const ave = await carregarAve('tucano-de-bico-verde', { base: '/modelos/' })
cena.add(ave)
ave.olharPara(camera.position)

let anterior
renderer.setAnimationLoop(agora => {
  const dt = anterior === undefined ? 0 : (agora - anterior) / 1000
  anterior = agora
  ave.atualizar(dt, camera)
  renderer.render(cena, camera)
})
```

Se a cena já tem um ciclo de renderização, adicione apenas `ave.atualizar(dt, camera)` antes de desenhar cada quadro. Informe o tempo em segundos.

- **Detalhe.** A câmera permite escolher o nível automaticamente pela distância. Para fixar um nível, passe `lod: 0`, `1` ou `2` nas opções de carregamento, do mais detalhado ao mais leve.
- **Canto.** `ave.cantar()` anima o bico e emite o evento `canto`. Para ouvir a gravação, reproduza o MP3 correspondente de [sons](sons/) ao receber o evento.
- **Voo.** `ave.voarPara(destino)` recebe um `THREE.Vector3`. Continue atualizando a ave durante o voo. A promessa se resolve quando ela pousa ou quando você interrompe o voo.
- **Chão.** Para espécies que andam, use `ave.andar(0.3)` para avançar a 0,3 m/s, `ave.andar(0)` para parar e `ave.comer()` para bicar.
- **Bandos.** `ave.irma()` cria outra ave que compartilha geometria e texturas. Descarte as cópias antes de chamar `ave.descartar()` na original.

## Geração e testes

Execute os comandos na raiz do repositório.

- `node aves/gerador/gerar.mjs bem-te-vi` recria o GLB com ImageMagick. Use `--rapido` para gerar uma versão com texturas PNG sem essa dependência.
- `npm test` verifica medidas, níveis de detalhe e animações.
- `python3 aves/conferir_blender.py --so-conferir` valida os modelos com `bpy` 4.5. Para gerar um arquivo editável, use `python3 aves/conferir_blender.py bem-te-vi`. Isso substitui o arquivo da espécie em [blender](blender/).
- Com a galeria local em execução, Chrome e ImageMagick instalados, use `node aves/fotos.mjs saida.png '[{"a":"bem-te-vi","cam":[0.9,0.12,0.1,0,0.045,0],"fov":18}]'` para gerar uma imagem.

Para modelar outra espécie, consulte o exemplo do [sabiá-laranjeira](especies/sabia-laranjeira.mjs) e o [molde](gerador/molde.mjs). O perfil usa 16 pontos no dorso e 16 no ventre. Para as espécies com gravação, [silabas.json](sons/silabas.json) contém os tempos usados na animação do bico.

## Fontes e limites

As medidas de asa, cauda, bico e tarso das 25 espécies com gravação vêm do [AVONET](https://doi.org/10.1111/ele.13898). As referências fotográficas orientaram as estimativas de largura do corpo, curvatura do bico e cor da plumagem. Os modelos representam adultos e não cobrem todas as variações de sexo, idade ou muda. Os movimentos são aproximações artísticas. Consulte os [créditos](CREDITOS.md) para conhecer as fontes.
