---
title: "Big Shot"
summary: "Captura e gravação de tela com anotações ao vivo, OCR, webcam sobreposta e codificação por GPU, integrada ao fluxo nativo do GNOME Shell e do Cinnamon."
category: "Criação"
lang: "GJS · GNOME Shell · GStreamer · Tesseract"
repo: "https://github.com/big-comm/gnome-shell-big-shot"
icon: "📸"
accent: "pink"
order: "23"
status: "BigCommunity 2026"
---

## O que faz

O Big Shot é a ferramenta de captura e gravação do BigCommunity. Em vez de
abrir um editor separado, ele estende a interface nativa de Print Screen do
GNOME Shell: você tira print, anota, faz OCR do texto e grava a tela ou uma
janela — tudo no mesmo fluxo. Também existe uma versão para Cinnamon.

## Funcionalidades

- **16 ferramentas de anotação:** seta, linha, retângulo, elipse, texto,
  marca-texto, censura, desfoque, inverter cores, lupa com legenda, numeradores,
  borracha e mais.
- **OCR com Tesseract:** detecta os idiomas instalados, escolhe pelo locale e
  copia o texto extraído para a área de transferência.
- **Gravação de tela inteira, área ou janela**, com escolha de 15, 24, 30 ou
  60 FPS e resolução a 100%, 75%, 50% ou 33%.
- **Áudio do sistema e microfone**, separados ou mixados; seleção de dispositivo.
- **Webcam sobreposta:** prévia arrastável, 8 máscaras e 5 tamanhos.
- **Anotação ao vivo ou pausada:** pausa gera segmentos juntados com
  `ffmpeg -c copy` sem perda.
- **Codificação por GPU:** detecta NVIDIA (NVENC), AMD/Intel (VA-API) e cai
  para software (OpenH264/x264) quando necessário; codecs H.264, H.265/HEVC e
  VP9.
- **Print durante gravação** e cópia do PNG composto direto para a área de
  transferência.

## Detalhes técnicos

Extensão do **GNOME Shell escrita em GJS/JavaScript**, integrada ao
**GStreamer**, PipeWire, ffmpeg e Tesseract (opcional para OCR). A versão GNOME
declara compatibilidade com Shell 46 a 50, com testes ponta a ponta no GNOME 50
e ajuste para o GNOME 49. A versão Cinnamon fica em
[big-comm/cinnamon-big-shot](https://github.com/big-comm/cinnamon-big-shot).
No GNOME do BigCommunity, os atalhos ao vivo também aparecem na ISO Taliabu.
