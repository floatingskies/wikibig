---
title: "Big Audio Converter"
summary: "Converte áudio entre os principais formatos, extrai faixas de vídeo e oferece edição com forma de onda, equalizador e redução de ruído por IA."
category: "Criação"
lang: "Python · GTK4 · Libadwaita · FFmpeg"
repo: "https://github.com/biglinux/big-audio-converter"
icon: "🎵"
accent: "green"
order: "01"
status: "Na ISO"
---

## O que faz

O Big Audio Converter é o conversor de áudio do BigLinux. Ele pega arquivos
nos formatos mais comuns, extrai o som de vídeos e deixa você editar a faixa
antes de salvar. Tudo em uma janela GTK4, sem precisar decorar comandos do
FFmpeg.

## Funcionalidades

- Converte entre **MP3, FLAC, OGG, WAV, AAC, Opus, WMA e M4A**.
- Extrai o áudio de arquivos de vídeo para salvar só a faixa sonora.
- Editor com forma de onda e corte sem perda quando o formato permite.
- Equalizador de 10 bandas para ajustar graves, médios e agudos.
- Redução de ruído com IA para gravações com chiado ou ambiente barulhento.
- Processamento em lote para converter vários arquivos de uma vez.

## Detalhes técnicos

A interface usa **Python + GTK4/Libadwaita** e o trabalho pesado fica com o
**FFmpeg**, chamado pela aplicação. O código está em
[biglinux/big-audio-converter](https://github.com/biglinux/big-audio-converter).

**Dica:** para guardar música sem perder qualidade, use FLAC. Para economizar
espaço em celular ou pendrive, MP3 e Opus resolvem bem.
