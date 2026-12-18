---
title: "Big Remote Play"
summary: "Coordenador de jogo remoto em Python + GTK4: compartilha o desktop ou só a janela do jogo com Sunshine, conecta pelo Moonlight e cria rede privada com Tailscale, Headscale ou ZeroTier."
category: "Comunicação"
lang: "Python 3.11+ · GTK4 · Libadwaita · Sunshine/Moonlight"
repo: "https://github.com/biglinux/big-remote-play"
icon: "🎮"
accent: "green"
order: "22"
status: "Novo 2026"
---

## O que faz

O Big Remote Play junta as peças do jogo remoto no Linux em uma interface
só. O jogo roda no seu PC (o computador que compartilha), e você joga de
outro PC, TV, notebook ou celular usando o Moonlight. Se a rede for externa,
o app guia a criação de uma rede privada com Tailscale, Headscale ou ZeroTier,
sem abrir portas no roteador.

## Funcionalidades

- **Compartilhar o jogo:** desktop inteiro pelo Sunshine, jogo do Steam, Lutris
  ou Heroic, ou apenas a **janela do jogo** (Game Window).
- **Biblioteca de jogos:** encontra jogos instalados no Steam, Lutris e Heroic
  e oferece os escolhidos no Moonlight, com entradas prontas como Desktop Low,
  Steam Big Picture e uma por tela.
- **Conectar de qualquer lugar:** descoberta na rede local com Avahi e
  conexão por Tailscale, Headscale ou ZeroTier; dispensa abrir portas.
- **Jogar em grupo:** até quatro dispositivos na mesma máquina, cada um com
  seu controle.
- **Celular como controle:** app Big Remote Play Controller com toque
  multitoque, layouts Pad, Shooter, Racing e Fighting, teclado extra e menu
  de transmissão (bitrate, codec, resolução, estatísticas).
- **Menu de transmissão no PC:** qualidade, latência, FPS, codec, trocar de
  tela, reconectar e encerrar o jogo com segurança.

## Detalhes técnicos

Interface em **Python 3.11+, GTK4, Libadwaita e PyGObject**. O app não
substitui o Sunshine nem o Moonlight: ele configura os dois e coordena o
fluxo. Usa PipeWire, GStreamer, KWin Wayland, xdg-desktop-portal, Avahi,
polkit e as APIs do Tailscale/ZeroTier. A versão 26.12.01 é a referência de
dezembro de 2026 e o pacote entrou no `biglinux-stable` em outubro de 2026.

**Requisitos:** Sunshine no PC que compartilha; Moonlight Qt no dispositivo
que conecta; para o Game Window no Wayland, KDE Plasma (KWin) ou Big
WindowMaker; no X11, funciona com ximagesrc. Pareie apenas devices confiáveis.
