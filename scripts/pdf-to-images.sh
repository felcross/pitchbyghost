#!/usr/bin/env bash
# Converte um PDF em imagens numeradas, prontas pra entrar na lista
# "slides" de um deck. Requer poppler-utils (pdftoppm).
#
# Instalação:
#   Ubuntu/Debian: sudo apt install poppler-utils
#   macOS:         brew install poppler
#
# Uso:
#   ./scripts/pdf-to-images.sh caminho/do/arquivo.pdf public/decks/meu-cliente/img
#
# Gera 01.jpg, 02.jpg, 03.jpg... na pasta de destino, uma imagem por
# página do PDF, na ordem. Depois é só referenciar cada uma no JSON
# do deck com a duração desejada.

set -euo pipefail

PDF_ENTRADA="${1:?Uso: pdf-to-images.sh <arquivo.pdf> <pasta-destino>}"
PASTA_DESTINO="${2:?Uso: pdf-to-images.sh <arquivo.pdf> <pasta-destino>}"

mkdir -p "$PASTA_DESTINO"

pdftoppm -jpeg -r 150 "$PDF_ENTRADA" "$PASTA_DESTINO/slide"

# Renomeia slide-1.jpg, slide-2.jpg... para 01.jpg, 02.jpg... com zero-padding
cd "$PASTA_DESTINO"
i=1
for arquivo in $(ls slide-*.jpg | sort -V); do
  novo_nome=$(printf "%02d.jpg" "$i")
  mv "$arquivo" "$novo_nome"
  i=$((i + 1))
done

echo "Pronto: $((i - 1)) imagens geradas em $PASTA_DESTINO"
