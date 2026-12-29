# Aves de Garuva e da Babitonga

Estudo de viabilidade de uma coleção aberta para Three.js, 28/12/2026. A primeira entrega é uma lista de triagem municipal. Os modelos da coleção ficam em [aves](../../aves/README.md).

## Evidência local

[garuva.csv](garuva.csv) reúne 300 espécies candidatas de 3.897 registros. Há 127 espécies em pelo menos dez datas e 49 em apenas uma. Uma data conta uma vez por espécie em todo o município. Registros podem representar listas compartilhadas ou trajetos. Não representam número de indivíduos. O eBird concentra 3.871 registros. Em 3.887 falta a incerteza espacial. Um ponto dentro do município pode representar uma trilha que cruza a divisa.

Execute `python3 docs/aves/inventario.py` na raiz com curl e Python 3.10+ para atualizar a tabela. A consulta é dinâmica. Em 28/12, a [API GBIF](https://techdocs.gbif.org/en/openapi/v1/occurrence) retornou 6.444 ocorrências brasileiras de Aves presentes, sem problema geográfico sinalizado, no retângulo envolvente. Aplicamos teste ponto em polígono na [malha simplificada do IBGE](https://servicodados.ibge.gov.br/api/v3/malhas/municipios/4205803?formato=application/vnd.geo+json&qualidade=maxima), exigimos espécie e chave com status aceito no GBIF e retivemos CC BY ou CC0. As datas extremas usam apenas registros com dia. O campo bases conta conjuntos de dados distintos. O status aceito diz respeito ao nome. A identificação e a ocorrência ainda precisam de revisão.

Créditos via GBIF, com contagem após filtros, agregação por espécie e supressão de coordenadas. [Cornell Lab, eBird](https://doi.org/10.15468/aomfnb) (3.871), [iNaturalist](https://doi.org/10.15468/ab3s5x) (17), [Birda](https://doi.org/10.15468/6kud7x) (4), [ICMBio, SISBio](https://doi.org/10.71819/wrldzz) (4) e [MCP-Aves](https://doi.org/10.15468/z9wv95) (1). Foram 3.896 registros [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) e um [CC0](https://creativecommons.org/publicdomain/zero/1.0/). Consulta à API em 28/12/2026, sem DOI próprio do recorte. Os DOI acima identificam os conjuntos de origem. Para reproduzir um recorte com versão fixa, consulte as [orientações de citação do GBIF](https://www.gbif.org/citation-guidelines).

## Como revisar e ampliar

1. Conciliar nomes científicos, sinônimos e nomes brasileiros com o [CBRO](https://www.cbro.org.br/resolucoes/). Usar chave interna estável e versionar a correspondência. Conferir evidências no [WikiAves de Garuva](https://www.wikiaves.com.br/municipio_4205803). Priorizar registros únicos, antigos, de divisa ou fora da distribuição esperada para revisão por observadores locais.
2. Manter uma tabela de evidências por espécie, município, mês, ambiente, fonte, precisão e parecer. Separar ocorrência documentada, candidata e regional. Rodar recortes independentes para Joinville, Araquari, Itapoá e São Francisco do Sul. Consultar também o [levantamento de Joinville e Araquari](https://www.ima.sc.gov.br/wp-content/uploads/2026/07/RIMA-CONTORNO-FERROVIARIO-DE-JOINVILLE-VARIANTE-ARAQUARI.pdf#page=57).
3. Amostrar mata de encosta, borda, quintais, pastos, rios e manguezais em diferentes estações. Registrar tempo, distância e listas completas. Só estimar frequência com esforço conhecido. Não publicar ninhos nem pontos sensíveis. Separar habitat observado de cenário sugerido para o jogo.
