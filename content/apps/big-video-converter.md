---
title: "Big Video Converter"
summary: "Converte vídeos entre formatos com aceleração por GPU NVIDIA, AMD ou Intel, controle de áudio e legendas, resolução personalizada e processamento em lote."
category: "Criação"
lang: "Python · GTK4 · Libadwaita · FFmpeg"
repo: "https://github.com/biglinux/big-video-converter"
icon: "🎬"
accent: "blue"
order: "02"
status: "Na ISO"
---

## O que faz

O Big Video Converter transforma vídeos para o formato que você precisa —
como o clássico **MKV para MP4** — usando o FFmpeg por baixo e uma interface
GTK4 simples por cima. Ele foi pensado para converter arquivos grandes sem
esquentar o processador à toa: se a placa de vídeo puder ajudar, ele usa.

## Funcionalidades

- Conversão entre formatos, incluindo **MKV para MP4**.
- Aceleração por hardware em **NVIDIA, AMD e Intel**.
- Codecs **H.264, H.265, AV1 e VP9**.
- Escolha de faixas de áudio e legendas, com opção de embutir ou manter separado.
- Resolução personalizada e ajustes de qualidade.
- Processamento em lote de pastas inteiras.
- Reaproveitamento de cortes marcados no Big Video Player.

## Detalhes técnicos

Interface em **Python + GTK4/Libadwaita**, motor **FFmpeg**. Os codecs de
hardware disponíveis dependem da GPU e do driver instalado — o
[Big Driver Manager](https://www.biglinux.com.br/pt-br/apps/biglinux-driver-manager)
ajuda a deixar essa parte em ordem. Código em
[biglinux/big-video-converter](https://github.com/biglinux/big-video-converter).

**Dica:** para enviar para redes sociais, H.264 + MP4 é o par mais compatível.
Para guardar o arquivo original, H.265 ou AV1 costumam economizar espaço.
