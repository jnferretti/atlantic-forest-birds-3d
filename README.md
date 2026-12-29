# Aves da Mata Atlântica em 3D

[Explorar a galeria](https://jnferretti.github.io/atlantic-forest-birds-3d/) · [Ver as 70 espécies](aves/README.md#espécies) · [Baixar modelos GLB](aves/modelos/) · [Consultar créditos](aves/CREDITOS.md)

Do bem-te-vi ao tucano-de-bico-verde, esta coleção reúne **70 espécies registradas em Garuva, Santa Catarina**. Na galeria, você pode girar os modelos, observar o voo e ouvir os cantos. Cada ave tem um esqueleto animado e três níveis de detalhe. Há [64 gravações de campo](aves/CREDITOS.md#sons). Para o guará, o tapicuru, a saíra-militar, o saí-azul, o urubu-de-cabeça-vermelha e o sanhaço-de-encontro-azul, a galeria oferece efeitos sintéticos identificados como simulações.

*Explore 70 animated bird species from southern Brazil in the [interactive gallery](https://jnferretti.github.io/atlantic-forest-birds-3d/) or download the GLB files for Three.js and Blender. Audio includes 64 field recordings and six clearly marked synthetic effects.*

[![Aves da Mata Atlântica — abrir trailer](trailer/capa.jpg)](https://raw.githubusercontent.com/jnferretti/atlantic-forest-birds-3d/main/trailer/aves.mp4)

**[▶ Trailer · 21 s · Full HD](https://raw.githubusercontent.com/jnferretti/atlantic-forest-birds-3d/main/trailer/aves.mp4)** · [Créditos do vídeo](trailer/CREDITOS.md)

## Como usar os modelos

- **Na galeria**, clique no nome da ave para escolher uma espécie. Abra o seletor novamente e clique em **Baixar GLB** para salvar o modelo exibido.
- **No Blender**, importe o GLB pela opção **Arquivo → Importar → glTF 2.0**. Você também pode abrir um dos [cinco arquivos .blend](aves/blender/).
- **No Three.js**, use `carregarAve` para adicionar uma ave à cena. O [guia técnico](aves/README.md#uso-com-threejs) mostra como animá-la e controlar o nível de detalhe.

## Rodar a galeria localmente

Com Node.js 22.12 ou superior, execute os comandos na raiz do repositório.

```sh
npm ci
npm run dev
```

Abra [a galeria local](http://127.0.0.1:5199/aves.html). Para executar os testes, use `npm test`. Para gerar o site estático na pasta `site/`, use `npm run build`. A compilação reúne os créditos e as licenças em `site/CREDITOS.txt`. Inclua o arquivo nos créditos do seu projeto e acrescente quaisquer alterações feitas na integração.

## Fontes e contribuições

O [inventário de Garuva](docs/aves/) orientou a seleção das espécies. Os modelos são representações artísticas e ainda precisam de revisão ornitológica. Para identificar uma ave em campo, consulte um guia especializado.

Encontrou uma diferença na plumagem, nas proporções ou no movimento? [Abra uma issue](https://github.com/jnferretti/atlantic-forest-birds-3d/issues/new) com o nome da espécie, o detalhe observado e um link para a referência. Evite divulgar a localização de ninhos.

## Autoria e licenças

Garuva 3D · Arlindo Ferretti Junior

- O código próprio usa a [licença MIT](aves/LICENSE).
- Modelos, texturas, animações e textos educativos próprios usam [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Os arquivos de áudio usam CC BY 4.0 ou CC0. Consulte os [créditos de cada gravação](aves/CREDITOS.md#sons) e o [guia de licenças](aves/LICENSING.md) antes de redistribuir a coleção.
