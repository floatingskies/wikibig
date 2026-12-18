---
title: "Ashyterm"
summary: "Terminal GTK4 com sessões SSH/SFTP, painéis divididos, arquivos remotos, realce inteligente de saída e segredos via libsecret; padrão no BigLinux e no BigCommunity."
category: "Sistema"
lang: "Python · GTK4 · Adwaita · VTE4"
repo: "https://github.com/big-comm/ashyterm"
icon: "💻"
accent: "blue"
order: "21"
status: "Na ISO"
---

## O que faz

O Ashyterm (Ashy Terminal) é o terminal moderno do ecossistema Big. Além de
executar comandos com o widget **VTE4**, ele integra gerenciamento de sessões
SSH e SFTP, um painel de arquivos remotos, painéis divididos e realce
automático de saída — sem pedir para você mexer no `.bashrc`. Em 2025 virou o
terminal padrão do BigLinux e do BigCommunity.

## Funcionalidades

- **Gerenciador de sessões:** salva sessões locais, SSH e SFTP em pastas
  aninhadas, com cores por aba e busca na barra lateral.
- **SSH completo:** autenticação por chave ou senha (guardada no GNOME
  Keyring/KWallet via libsecret), reutilização com ControlMaster, ProxyJump,
  encaminhamento de portas, X11 forwarding e comandos pós-login.
- **Importa `~/.ssh/config`** automaticamente e aceita conexão rápida com
  `ashyterm --ssh usuario@host`.
- **Múltiplas abas e painéis divididos** horizontal ou vertical.
- **Arquivos remotos:** transferência SFTP com arrastar e soltar; na Taliabu
  (2026) ganhou Tailscale SSH, rsync, download segmentado e OSC52.
- **Realce inteligente de saída** para comandos como ping, df, free e
  systemctl, aplicado pelo próprio terminal.
- **Aparência:** esquemas Solarized, Dracula e Nord; fonte, tamanho e
  transparência ajustáveis.
- **Backup automático** das sessões e configurações, logging estruturado e
  validação de entrada.

## Detalhes técnicos

Escrito em **Python + GTK4/Libadwaita** sobre **VTE4**, licença MIT. O código
atual fica em [big-comm/ashyterm](https://github.com/big-comm/ashyterm) e está
disponível também no Flathub (`org.communitybig.ashyterm`). Versão 1.17.2 em
dezembro de 2026.

**Dica:** adicione seus hosts no `~/.ssh/config`; eles aparecem sozinhos na
barra lateral. Para comandos repetitivos em várias máquinas, use a seleção de
abas em múltiplas sessões.
