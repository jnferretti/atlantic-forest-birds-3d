"""Revisa o índice Git ou prepara arquivos individuais de outra pasta sem aplicá-los."""
import argparse
import re
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SHARED = re.compile(r'aves/(?:(?:especies|gerador)/[a-z0-9-]+\.mjs|modelos/[a-z0-9-]+\.glb|sons/(?:[a-z0-9-]+\.mp3|silabas\.json)|index\.js|cena\.js|aves\.test\.mjs)')
OTHER = re.compile(r'(?:trailer/(?:aves\.mp4|capa\.jpg|CREDITOS\.md)|README\.md|\.gitignore|package(?:-lock)?\.json|aves\.html|build\.mjs|tools/revisar\.py|docs/aves/(?:README\.md|inventario\.py|garuva\.csv)|aves/(?:ambientes\.js|conservacao\.js|fichas\.js|fundos\.webp|sons/fontes\.json|blender/[a-z0-9-]+\.blend|LICENSE(?:-(?:three|meshoptimizer)\.txt)?|(?:README|CREDITOS|LICENSING)\.md|bancada\.html|fotos\.mjs|conferir_blender\.py))')
PRIVATE = re.compile(rb'/(?:Users|home)/[\w.-]+/|[A-Z]:\\Users\\|[\w.+-]+@[\w.-]+\.[a-z]{2,}|https?://[^/\s]+:[^/\s]+@', re.I)


def git(*args):
    return subprocess.check_output(['git', *args], cwd=ROOT)


def check(folder):
    for f in folder.rglob('*'):
        if f.is_symlink():
            raise SystemExit('Link recusado')
        if f.is_file():
            data = f.read_bytes()
            if f.suffix == '.blend':
                data = subprocess.check_output(['zstd', '-dqc', str(f)])
            if PRIVATE.search(data):
                raise SystemExit('Possível dado pessoal em ' + str(f.relative_to(folder)))
    subprocess.run(['gitleaks', 'dir', '--redact=100', '--no-banner', str(folder)], check=True)


def review_index():
    with tempfile.TemporaryDirectory() as tmp:
        for row in git('ls-files', '-s', '-z').decode().split('\0'):
            if not row:
                continue
            meta, name = row.split('\t', 1)
            mode, oid, stage = meta.split()
            if mode not in ('100644', '100755') or stage != '0' or not (
                    SHARED.fullmatch(name) or OTHER.fullmatch(name)):
                raise SystemExit('Fora do escopo do índice público')
            dest = Path(tmp) / name
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(git('cat-file', 'blob', oid))
        check(Path(tmp))


def prepare(source, names):
    source = source.resolve(strict=True)
    with tempfile.TemporaryDirectory() as tmp:
        for name in names:
            if not SHARED.fullmatch(name):
                raise SystemExit('Arquivo fora do escopo de integração')
            f = source / name
            if f.resolve(strict=True) != f or not f.is_file():
                raise SystemExit('Origem inválida')
            dest = Path(tmp) / name
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(f.read_bytes())
        check(Path(tmp))
        review = Path(tempfile.mkdtemp(prefix='revisao-', dir=git('rev-parse', '--absolute-git-dir').decode().strip()))
        for name in names:
            dest = review / name
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes((Path(tmp) / name).read_bytes())
        print(review)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--origem', type=Path)
    parser.add_argument('arquivos', nargs='*')
    args = parser.parse_args()
    if bool(args.origem) != bool(args.arquivos):
        parser.error('Use --origem com arquivos explícitos ou nenhum argumento para revisar o índice')
    if args.origem:
        prepare(args.origem, args.arquivos)
    else:
        review_index()
