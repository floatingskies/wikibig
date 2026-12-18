---
title: "Big Driver Manager"
summary: "Detecta o hardware e instala drivers de vídeo NVIDIA ou Mesa, kernels LTS/RT/Xanmod, firmware, Wi-Fi, impressoras e scanners, com versão CLI."
category: "Sistema"
lang: "Python · GTK4 · Adwaita · CLI big-drivers"
repo: "https://github.com/biglinux/biglinux-driver-manager"
icon: "🔧"
accent: "green"
order: "12"
status: "Catálogo"
---

## O que faz

O Big Driver Manager é a ferramenta do BigLinux para deixar o hardware
funcionando direito sem decorar comandos. Ele detecta o que você tem e oferece
as opções certas de driver, kernel e firmware — do driver de vídeo ao suporte
de impressora.

## Funcionalidades

- **Detecção de hardware** para sugerir os drivers compatíveis.
- Drivers de vídeo **NVIDIA** e variantes **Mesa** (Stable, Amber, TKG-Stable e TKG-Git).
- Kernels **LTS, RT e Xanmod**, além de outras opções disponíveis no projeto.
- Instalação de **firmware**.
- Drivers de **Wi-Fi, impressora e scanner**.
- Versão gráfica e versão de linha de comando.

## Detalhes técnicos

O projeto é dividido em dois pacotes: o gráfico,
**`biglinux-driver-manager`** (Python + GTK4/Adwaita), e o de terminal,
**`big-driver-manager-cli`**, que instala o comando **`big-drivers`** sem
dependências gráficas — útil no Live, no instalador e no boot. As ações que
precisam de root usam **pkexec**. Código em
[biglinux/biglinux-driver-manager](https://github.com/biglinux/biglinux-driver-manager).

**Status:** página no catálogo oficial com disponibilidade não verificada nos
manifestos da ISO.

**Dica:** antes de trocar o kernel ou o driver de vídeo, leia as descrições na
própria interface e mantenha uma forma de dar boot pelo kernel antigo no GRUB.
