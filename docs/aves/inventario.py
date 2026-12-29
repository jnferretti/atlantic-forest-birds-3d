"""Python 3.10+. Gera agregados de triagem, sem coordenadas de aves."""
import csv
import json
from collections import defaultdict, Counter
from pathlib import Path
from subprocess import check_output

IBGE = 'https://servicodados.ibge.gov.br/api/v3/malhas/municipios/4205803?formato=application/vnd.geo+json&qualidade=maxima'
GBIF = ('https://api.gbif.org/v1/occurrence/search?country=BR&classKey=212'
        '&decimalLongitude=-49.0579,-48.6821&decimalLatitude=-26.1531,-25.9808'
        '&occurrenceStatus=PRESENT&hasGeospatialIssue=false&limit=300&offset=')


def ler(url):
    return json.loads(check_output(['curl', '-fsSL', '--retry', '3', url]))


def dentro(x, y, anel):
    return sum((b > y) != (d > y) and x < a + (y-b)*(c-a)/(d-b)
               for (a,b),(c,d) in zip(anel, anel[1:])) % 2


def gerar(malha, pagina):
    pol = malha['features'][0]['geometry']
    assert pol['type'] == 'Polygon'
    borda, *furos = pol['coordinates']
    assert all(-49.0579 <= x <= -48.6821 and -26.1531 <= y <= -25.9808 for x,y in borda)
    grupos, vistos = defaultdict(list), set()
    inicio = pagina(0)
    for i in range(0, inicio['count'], 300):
        lote = pagina(i) if i else inicio
        assert lote['count'] == inicio['count'] and lote['offset'] == i
        for r in lote['results']:
            vistos.add(r['key'])
            x, y = r['decimalLongitude'], r['decimalLatitude']
            if not dentro(x,y,borda) or any(dentro(x,y,f) for f in furos):
                continue
            if not any(s in r["license"] for s in ("/licenses/by/", "/publicdomain/zero/")):
                continue
            if r.get('speciesKey') and r.get('species') and r.get('taxonomicStatus') == 'ACCEPTED':
                grupos[r['speciesKey']].append(r)
    assert len(vistos) == inicio['count'] and grupos
    registros = [r for g in grupos.values() for r in g]
    print(len(registros), len(grupos), Counter(r.get('datasetName') for r in registros))
    print(Counter(r['datasetKey'] for r in registros), Counter(r['license'] for r in registros))
    print(Counter((r['decimalLongitude'],r['decimalLatitude']) for r in registros).most_common(3))
    linhas = []
    for chave, g in grupos.items():
        dias = sorted({r['eventDate'][:10] for r in g if len(r.get('eventDate','')) >= 10 and r.get('day')})
        linhas.append([g[0]['species'],chave,len(g),len(dias),dias[0] if dias else '',dias[-1] if dias else '',
                       len({r['datasetKey'] for r in g}),sum('coordinateUncertaintyInMeters' not in r for r in g)])
    with Path(__file__).with_name('garuva.csv').open('w', encoding='utf8',newline='') as f:
        w = csv.writer(f,lineterminator='\n')
        w.writerow(['especie_gbif','speciesKey','registros','dias_distintos','primeira_data','ultima_data','bases','sem_incerteza_informada'])
        w.writerows(sorted(linhas,key=lambda l:(-l[3],l[0])))


if __name__ == '__main__':
    gerar(ler(IBGE), lambda i: ler(GBIF + str(i)))
