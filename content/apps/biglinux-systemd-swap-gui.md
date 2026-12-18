---
title: "BigLinux Swap Manager"
summary: "Configura ZRAM, zswap e swap em arquivo de forma visual, com gráfico de uso de RAM e swap e modo automático do biglinux-systemd-swap."
category: "Sistema"
lang: "Python · GTK4 · Libadwaita · biglinux-systemd-swap"
repo: "https://github.com/biglinux/biglinux-systemd-swap-gui"
icon: "💾"
accent: "blue"
order: "16"
status: "Catálogo"
---

## O que faz

O BigLinux Swap Manager é a interface gráfica para o sistema de swap do
BigLinux. Em vez de editar configurar systemd ou arquivos de swap na mão, você
escolhe a estratégia visualmente e acompanha o uso de memória e swap em um
gráfico.

## Funcionalidades

- Escolha visual da **estratégia de swap**.
- Configuração de **ZRAM**, **zswap** e arquivos de swap.
- Gráfico de uso de **RAM e swap** em tempo real.
- **Modo automático** recomendado pelo `biglinux-systemd-swap`.
- Aplicação de presets de acordo com a quantidade de memória e o uso do PC.

## Detalhes técnicos

Interface em **Python + GTK4/Libadwaita**, apoiada no núcleo
**`biglinux-systemd-swap`**. Código em
[biglinux/biglinux-systemd-swap-gui](https://github.com/biglinux/biglinux-systemd-swap-gui).

**Status:** página no catálogo oficial com disponibilidade não verificada nos
manifestos da ISO.

**Dica:** se você não tem certeza do que escolher, use o modo recomendado. ZRAM
e zswap são complementares e dependem do tipo de uso e da memória disponível.
