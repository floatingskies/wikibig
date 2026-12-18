---
title: "Big Hardware Info"
summary: "Inventário completo do PC em GTK4: CPU, GPU, memória, armazenamento, bateria, sensores, webcams e Bluetooth, com SMART, busca e exportação em HTML."
category: "Sistema"
lang: "Python · GTK4 · Libadwaita · inxi"
repo: "https://github.com/biglinux/big-hardware-info"
icon: "🖥️"
accent: "cyan"
order: "05"
status: "Catálogo"
---

## O que faz

O Big Hardware Info mostra, em uma janela só, o que tem dentro do seu
computador. É a ferramenta útil para descobrir o modelo exato de placa de
vídeo, placa-mãe, memória ou disco antes de pedir ajuda no fórum ou instalar
um driver.

## Funcionalidades

- Lista **CPU, GPU, RAM, armazenamento, bateria e sensores**.
- Detecta **webcams e dispositivos Bluetooth**.
- Verifica saúde de discos com **SMART**.
- Mostra dispositivos **PCI e USB**.
- Busca interna para achar rápido um componente.
- Exporta o relatório em **HTML** para compartilhar ou guardar.

## Detalhes técnicos

A interface é feita em **Python + GTK4/Libadwaita** e usa o **inxi** para
coletar parte das informações do sistema. Repositório:
[biglinux/big-hardware-info](https://github.com/biglinux/big-hardware-info).

**Status:** página no catálogo oficial com disponibilidade não verificada nos
manifestos da ISO.

**Dica:** anexe o HTML exportado ao pedir suporte — fica muito mais fácil
alguém identificar o seu hardware.
