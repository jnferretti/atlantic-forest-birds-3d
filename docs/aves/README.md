# Inventário de aves de Garuva, Santa Catarina

A [tabela de ocorrências](garuva.csv) reúne 3.897 registros de 300 espécies candidatas no município. Ela orientou a seleção das [aves modeladas em 3D](../../aves/README.md).

## Como interpretar os registros

Cada espécie aparece em uma linha. A coluna `registros` conta ocorrências e `dias_distintos` conta cada data apenas uma vez por espécie em todo o município. Há 127 espécies registradas em pelo menos dez datas e 49 em apenas uma.

Listas compartilhadas e trajetos podem gerar vários registros. A contagem depende do esforço de observação e não permite estimar o número de indivíduos. O eBird responde por 3.871 registros. Em 3.887 ocorrências, a fonte não informa a incerteza espacial. Uma trilha pode cruzar a divisa municipal mesmo quando o ponto informado fica em Garuva.

## Como reproduzir a consulta

Execute `python3 docs/aves/inventario.py` na raiz com curl e Python 3.10+ para atualizar a tabela. A consulta é dinâmica. Em 28/12/2026, a [API GBIF](https://techdocs.gbif.org/en/openapi/v1/occurrence) retornou 6.444 ocorrências brasileiras de Aves presentes, sem problema geográfico sinalizado, no retângulo envolvente. Aplicamos teste ponto em polígono na [malha simplificada do IBGE](https://servicodados.ibge.gov.br/api/v3/malhas/municipios/4205803?formato=application/vnd.geo+json&qualidade=maxima), exigimos espécie e chave com status aceito no GBIF e retivemos CC BY ou CC0. As datas extremas usam apenas registros com dia. O campo `bases` conta conjuntos de dados distintos. O status aceito diz respeito ao nome. A identificação e a ocorrência ainda precisam de revisão.

## Fontes e licenças

Créditos via GBIF, com contagem após filtros, agregação por espécie e supressão de coordenadas. [Cornell Lab, eBird](https://doi.org/10.15468/aomfnb) (3.871), [iNaturalist](https://doi.org/10.15468/ab3s5x) (17), [Birda](https://doi.org/10.15468/6kud7x) (4), [ICMBio, SISBio](https://doi.org/10.71819/wrldzz) (4) e [MCP-Aves](https://doi.org/10.15468/z9wv95) (1). Foram 3.896 registros [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) e um [CC0](https://creativecommons.org/publicdomain/zero/1.0/). Consulta à API em 28/12/2026, sem DOI próprio do recorte. Os DOI acima identificam os conjuntos de origem. Para reproduzir um recorte com versão fixa, consulte as [orientações de citação do GBIF](https://www.gbif.org/citation-guidelines).

## Como contribuir

Para sugerir uma correção, informe a espécie, a data e a fonte da observação. Consulte a [lista do CBRO](https://www.cbro.org.br/resolucoes/) para verificar a nomenclatura e o [WikiAves de Garuva](https://www.wikiaves.com.br/municipio_4205803) para comparar registros locais. Preserve a localização de ninhos e de espécies sensíveis.
