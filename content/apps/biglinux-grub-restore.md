---
title: "BigLinux GRUB Restore"
summary: "Ferramenta de Live USB para diagnosticar e reparar o GRUB com fluxo guiado, validação EFI/BIOS, suporte a BTRFS e chroot interativo."
category: "Sistema"
lang: "Python · GTK4 · Libadwaita"
repo: "https://github.com/biglinux/biglinux-grub-restore"
icon: "🧯"
accent: "yellow"
order: "13"
status: "Na ISO"
---

## O que faz

Quando o GRUB some e o PC só liga no Windows, o BigLinux GRUB Restore entra
em ação a partir do pendrive Live do BigLinux. Ele diagnostica o problema e
guia a recuperação do gerenciador de boot, com cuidado para não gravar as
configurações no lugar errado.

## Funcionalidades

- Fluxo guiado de **diagnóstico e reparo**.
- Validação do **alvo EFI ou BIOS** antes de instalar o GRUB.
- Detecta **raiz BTRFS** e partição **`/boot` separada**.
- Validação de arquivos do **GRUB e do initramfs**.
- Acesso a ferramentas de **chroot**.
- Modos **Intermediário** e **Completo** para controlar o nível de intervenção.

## Detalhes técnicos

Feito em **Python + GTK4/Libadwaita** para rodar no ambiente Live do BigLinux.
Repositório:
[biglinux/biglinux-grub-restore](https://github.com/biglinux/biglinux-grub-restore).

**Dica:** antes de confirmar qualquer reparo, o app valida o dispositivo de
destino. Leia com calma a revisão final e não escolha o disco errado.
