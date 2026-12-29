# Aves da Mata Atlântica em 3D

Vinte e cinco aves comuns de Garuva, SC, e da Mata Atlântica em volta, adultas, em escala real, para Three.js e Blender. A escolha seguiu os registros do município: o estudo está em [docs/aves](../docs/aves/README.md).

Ver no navegador: `npm run dev` e abrir `http://localhost:5199/aves.html`.

## Licenças

O código próprio usa [MIT](LICENSE). Os modelos, as texturas, as animações e os textos educativos próprios usam [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Consulte o [guia de licenças](LICENSING.md) e os [créditos de cada gravação](CREDITOS.md#sons) antes de redistribuir.

## Espécies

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

Registros do GBIF, na consulta descrita no estudo. Onde macho e fêmea são diferentes (canário-da-terra, tiê-preto, tiê-sangue, pardal, rolinha-roxa), o modelo é o macho.

## O que há em cada modelo

- Penas de contorno, asa e cauda em geometria. Cada pena de voo tem osso próprio: 10 primárias por asa, 12 retrizes na cauda (10 no tucano).
- Três níveis no mesmo arquivo e no mesmo esqueleto de 98 ossos: de 65 a 85 mil, de 10 a 13 mil e menos de 2 mil triângulos.
- Seis movimentos: `repouso`, `canto`, `voo`, `planeio`, `decolagem` e `pouso`. As que pousam no chão têm também `andar` e `comer`; canário, pardal, sabiá e tico-tico andam aos pulinhos.
- Metros, frente em +Z, cima em +Y. A origem fica no topo do poleiro, entre os pés. O raio do poleiro está em `ave.dados.poleiro`; zero quer dizer que a ave pousa no chão.

## Uso

```js
import { carregarAve } from './aves/index.js';
const ave = await carregarAve('tucano-de-bico-verde');   // lod: 'auto', 0, 1 ou 2
cena.add(ave);
ave.cantar();
ave.olharPara(camera.position);
await ave.voarPara(new THREE.Vector3(2, 1.5, -3));
// só as que pousam no chão
ave.andar(0.3);   // m/s, para onde a ave está virada; zero para
ave.comer();
// a cada quadro
ave.atualizar(dt, camera);
```

O som fica por conta da cena: ouça o evento `canto` e toque o arquivo de `sons/`. O nível automático depende de passar a câmera em `atualizar`. No passo, o pé de apoio não escorrega: o movimento acompanha a velocidade pedida, e `ave.dados.passo` guarda a velocidade natural. Quem chama cuida do rumo e da altura do chão. `ave.irma()` cria outra ave da mesma espécie sem repetir malha e textura. Se a ave for descartada, chame `ave.descartar()`.

## Refazer

- `node aves/gerador/gerar.mjs [especie]` recria os GLB (precisa de ImageMagick; `--rapido` dispensa).
- `node aves/gerador/gerar.mjs bem-te-vi --jogo` grava em `public/bichos` a versão da cidade, com textura de 1024 e geometria comprimida (precisa do gltfpack). O bem-te-vi e o tico-tico mantêm o nível mais detalhado. Para as outras 23 espécies, acrescente `--sem-perto`. No celular e na qualidade baixa, o tico-tico usa no máximo o nível intermediário.
- `node --test aves/aves.test.mjs` confere medidas, níveis, dedos e ciclo de voo.
- `python aves/conferir_blender.py` (bpy 4.5) abre os GLB e grava os `.blend`; com `--so-conferir`, só confere. O repositório traz os `.blend` de cinco aves; as outras abrem no Blender pelo próprio GLB, ou pelo comando com o nome da espécie.
- `node aves/fotos.mjs saida.png '[{"a":"bem-te-vi","cam":[0.9,0.12,0.1,0,0.045,0],"fov":18}]'` fotografa na bancada.

Para criar outra ave, copie um arquivo de `especies/` que use `gerador/molde.mjs`, como `sabia-laranjeira.mjs`. Bastam uma foto de perfil, com 16 pontos no dorso e 16 no ventre, e as medidas do AVONET; as cores são uma função do lugar da pena no corpo. O tempo do bico no canto vem de `sons/silabas.json`, medido no volume de cada gravação.

## Fontes e limites

Medidas do [AVONET](https://doi.org/10.1111/ele.13898): asa, cauda, bico e tarso. A largura do corpo, a curvatura do bico e as cores foram estimadas a olho em fotos do iNaturalist e ainda precisam da revisão de um ornitólogo. As vinte aves feitas com o molde usam proporções de asa e de pernas comuns ao grupo, ajustadas pelas medidas. Não há fêmea das espécies em que ela é diferente, nem jovem, nem muda. O passo e a bicada foram feitos de observação geral, sem vídeo medido quadro a quadro. Créditos em [CREDITOS.md](CREDITOS.md).
