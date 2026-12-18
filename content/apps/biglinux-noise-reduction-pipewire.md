---
title: "BigLinux Microphone"
summary: "Redução de ruído por IA no microfone e no áudio do sistema, com modelos neurais, equalizador, gate, cancelamento de eco, efeitos de voz e applet do Plasma."
category: "Comunicação"
lang: "Python · Rust · GTK4 · libadwaita · PipeWire"
repo: "https://github.com/biglinux/biglinux-noise-reduction-pipewire"
icon: "🎙️"
accent: "violet"
order: "14"
status: "Na ISO"
---

## O que faz

O **biglinux-noise-reduction-pipewire** — que aparece como BigLinux Microphone
— limpa o som que entra pelo microfone e, se você quiser, também o áudio que
sai do sistema. Ele usa modelos de IA para reduzir ruído e roda em cima do
PipeWire, então funciona com qualquer app de chamada, gravação ou transmissão.

## Funcionalidades

- Redução de ruído com modelos de IA: **GTCRN, DNS3, VCTK e DeepFilterNet3** (opcional).
- Filtro para o **microfone** e, opcionalmente, para o **áudio do sistema**.
- **Equalizador** com presets, **gate** e cancelamento de eco **WebRTC**.
- **Mudança de voz** e efeito de **rádio**.
- Espectro de **30 bandas**.
- Monitoramento por **fone de ouvido**.
- **Applet do Plasma 6** e filtro inteligente no **WirePlumber**.

## Detalhes técnicos

A interface é **GTK4 + libadwaita**, com partes em **Rust** e integração com
**PipeWire**. Repositório:
[biglinux/biglinux-noise-reduction-pipewire](https://github.com/biglinux/biglinux-noise-reduction-pipewire).

**Dica:** em reuniões, combine a redução de ruído com o gate e o cancelamento
de eco. Teste com o monitoramento antes de entrar na chamada.
