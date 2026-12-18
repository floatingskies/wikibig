---
title: "AshyWall"
summary: "Biblioteca de papéis de parede para BigCommunity GNOME: organiza imagens locais e fontes online, aplica nos temas claro/escuro e inclui leitor RSS opcional."
category: "Uso diário"
lang: "Python · GTK4 · Libadwaita"
repo: "https://github.com/big-comm/ashywall"
icon: "🖼️"
accent: "cyan"
order: "25"
status: "BigCommunity 2026"
---

## O que faz

O AshyWall junta em uma janela só o que hoje exige navegador, pasta de
Downloads e painel de Aparência do GNOME: encontrar um papel de parede, ver
os detalhes, organizar em coleções e aplicar na hora. Ele é voltado ao
**BigCommunity GNOME** e foi feito com a mesma linguagem visual do Ashyterm e
do Ashy Pass.

## Funcionalidades

- **Biblioteca local:** papéis do sistema, pasta de downloads e pastas que
  você escolher, com busca e filtro por orientação e resolução.
- **Fontes online:** BigLinux, Wallhaven, Bing e Wikimedia Commons, exibindo
  crédito de autor e licença quando a fonte fornece.
- **Pré-visualização:** dimensões reais, simulação de recorte por monitor,
  ajuste à janela e visualização em tamanho real.
- **Aplicar no GNOME:** escolhe estilo claro, escuro ou os dois, com desfazer e
  restauração do papel anterior.
- **Favoritos e coleções:** organiza imagens locais e online sem duplicar
  arquivos; remover pasta ou coleção não apaga suas imagens.
- **Troca automática:** usa imagens locais de uma seção ou coleção, com
  intervalo e sorteio; o GNOME continua trocando mesmo com o app fechado.
- **Leitura RSS/Atom opcional:** fontes agrupadas por categoria, busca, lido/não
  lido e resumos em cache para ler offline.
- **29 idiomas**, tema claro/escuro e adaptação a janelas estreitas.

## Detalhes técnicos

App em **Python 3.12+, GTK4, Libadwaita, Pillow e defusedxml**; licença MIT.
No GNOME, o app aplica um papel por estilo em todos os monitores (papel por
monitor e portal Flatpak ainda não são suportados). Dados em
`~/.local/share/ashywall/` e cache em `~/.cache/ashywall/`. O pacote
`ashywall` está no repositório de testes do BigCommunity em dezembro de 2026.
Código em [big-comm/ashywall](https://github.com/big-comm/ashywall).
