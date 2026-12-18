---
title: "Big Video Player"
summary: "Player de vídeo em Rust com GTK4, aceleração por hardware, legendas avançadas, IPTV e filtros de imagem como FSR e Anime4K."
category: "Multimídia"
lang: "Rust · GTK4 · libadwaita · libmpv"
repo: "https://github.com/biglinux/big-multimedia"
icon: "📺"
accent: "pink"
order: "03"
status: "Catálogo"
---

## O que faz

O Big Video Player é o player moderno do BigLinux, escrito em **Rust** e
construído sobre GTK4, libadwaita e libmpv. Ele toca arquivos locais, DVDs,
Blu-rays, imagens ISO e transmissões de IPTV, com foco em aceleração por
hardware e controle fino da imagem e das legendas.

## Funcionalidades

- Decodificação por hardware com **VAAPI, VDPAU e NVDEC**.
- Suporte a **MP4, MKV, WebM, DVD, Blu-ray e ISO**, além de streams.
- Legendas com faixa secundária, ajuste de atraso e personalização de estilo.
- Equalizador de áudio e melhoria de imagem com **HDR, FSR e Anime4K**.
- Suporte a **IPTV**, conteúdo online e TV.
- Marcação de cortes que podem ser enviados ao Big Video Converter.

## Detalhes técnicos

O player usa o **libmpv** como motor de reprodução e a stack
**Rust + GTK4 + libadwaita** na interface. O repositório é o
[biglinux/big-multimedia](https://github.com/biglinux/big-multimedia).

**Status:** página no catálogo oficial com disponibilidade não verificada nos
manifestos da ISO. Pode estar em desenvolvimento ou ser instalado por outro
caminho.
