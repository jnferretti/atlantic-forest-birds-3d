# Aves da Mata Atlântica em 3D

[Explorar as 25 aves](https://jnferretti.github.io/atlantic-forest-birds-3d/) · [Baixar modelos GLB](aves/modelos/) · [Ver espécies e API](aves/README.md) · [Créditos](aves/CREDITOS.md)

Coleção independente de Garuva, Santa Catarina, para Three.js e Blender. Abra o seletor de espécies na galeria para baixar a ave exibida. Cada modelo tem três níveis de detalhe, esqueleto e movimentos. Há [25 gravações](aves/sons/) e [cinco arquivos Blender](aves/blender/). Todas as espécies podem ser importadas no Blender pelo GLB.

**25 animated birds from southern Brazil for Three.js and Blender.** Explore the [interactive gallery](https://jnferretti.github.io/atlantic-forest-birds-3d/) in Portuguese. Original code is MIT. Original models and educational text are CC BY 4.0. Recordings retain their individual licenses.

O [inventário de Garuva](docs/aves/) orientou a seleção. A quantidade de registros depende do esforço de observação. Os modelos são aproximações artísticas e ainda precisam de revisão ornitológica. Evite usá-los para identificação científica.

## Uso local

Com Node.js 22.12 ou superior, execute `npm ci`, `npm test` e `npm run dev`. Abra [a galeria local](http://127.0.0.1:5199/aves.html). Para gerar o site estático em `site/`, execute `npm run build`. O site inclui apenas a demonstração, seus recursos e os avisos de licença.

Em projetos que empacotam o JavaScript, copie os GLBs para uma pasta pública e informe a URL dessa pasta, com barra final, em `carregarAve(chave, { base })`. O [guia técnico](aves/README.md) explica animação, geração e exportação para o jogo.

## Integração com o jogo

O jogo e a biblioteca têm históricos independentes. Avalie cada mudança pela utilidade fora do jogo. Aceitamos melhorias de anatomia, movimento, som, desempenho e ferramentas reutilizáveis. Mantenha mapas, contas, serviços, telemetria, configurações e regras de aparição no jogo.

1. Com Python 3.10+, Gitleaks e zstd instalados, execute `python3 tools/revisar.py --jogo ../jogo aves/especies/pardal.mjs` indicando a pasta local e cada arquivo desejado. O comando verifica os candidatos e os separa em uma pasta dentro de `.git`. Nenhum arquivo de trabalho é substituído.
2. Compare com `git diff --no-index aves/especies/pardal.mjs PASTA/aves/especies/pardal.mjs`. Incorpore só os trechos aprovados. Confira autoria, licença, alterações, referências e metadados. Regenere modelos a partir do código revisado quando possível. O importador recusa arquivos Blender. Se precisar incluí-los manualmente, remova caminhos locais e confira o conteúdo descompactado.
3. Atualize os créditos, rode `npm test` e `npm run build`. Adicione caminhos explícitos com `git add`. Confira `git diff --cached` e rode `python3 tools/revisar.py` para verificar todo o índice antes do commit. Revise também `site/` com `gitleaks dir --redact=100 site` antes de publicar a galeria. As verificações automáticas complementam a revisão humana.
4. Para levar modelos de volta ao jogo, use a opção `--jogo` do gerador e transfira os GLBs otimizados selecionados. Nenhum comando de integração publica ou sincroniza automaticamente.

## Licenças

Garuva 3D · Arlindo Ferretti Junior. Código próprio sob [MIT](aves/LICENSE). Modelos, texturas, animações e textos educativos próprios sob [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Ao redistribuir, preserve os [créditos por arquivo](aves/CREDITOS.md) e consulte o [guia de licenças](aves/LICENSING.md). Gravações e dados de terceiros mantêm seus termos de origem.
