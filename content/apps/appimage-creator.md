---
title: "AppImage Creator"
summary: "Transforma qualquer aplicativo Linux em um AppImage portátil, com builds em contêineres Distrobox, detecção automática de dependências, atualização embutida e interface GTK4."
category: "Criação"
lang: "Python · GTK4 · Libadwaita · Distrobox"
repo: "https://github.com/big-comm/appimage-creator"
icon: "📦"
accent: "green"
order: "28"
status: "BigCommunity"
---

## O que faz

O AppImage Creator empacota um programa Linux existente em um único arquivo
`.AppImage`. Você aponta para o executável e ele descobre o resto: que tipo de
aplicativo é, quais arquivos pertencem a ele, quais bibliotecas do sistema
precisa e como deve iniciar. Os builds rodam em contêineres Distrobox com
distribuições mais antigas, o que aumenta a compatibilidade do resultado.

## Funcionalidades

- **Detecção inteligente:** identifica Python, Python em wrapper, GTK, Qt,
  Java, Electron, shell script e binários compilados (Rust, Go, C/C++, etc.),
  além de projeto, `.desktop`, ícones e traduções.
- **Build em contêiner:** sete ambientes prontos (Ubuntu 24.04/22.04/20.04,
  Debian 12/11, Fedora 41 e AlmaLinux 9), gerenciados pelo app.
- **Empacota dependências:** GTK3/GTK4, Libadwaita, VTE, Qt, GStreamer, MPV,
  libsecret, typelibs e bibliotecas carregadas em tempo de execução.
- **Múltiplos lançadores:** um pacote com GUI e CLI vira um AppImage com todos
  os executáveis.
- **Atualização automática opcional:** avisos e atualização em um clique via
  GitHub Releases ou servidor próprio.
- **Integração com o desktop:** o AppImage gerado pode se adicionar ao menu de
  aplicativos.
- **Interface em 28 idiomas** (gettext) e log de build ao vivo.

## Detalhes técnicos

Feito em **Python 3.10+, GTK4, Libadwaita e VTE4**, licença GPL-3.0. Usa
Distrobox com Podman ou Docker; `appimagetool` e `linuxdeploy` são baixados
 automaticamente na primeira execução e ficam em cache. A versão 1.4.0 (julho
de 2026) trouxe AppImages menores e mais portáveis. Código em
[big-comm/appimage-creator](https://github.com/big-comm/appimage-creator).

**Dica:** escolha o ambiente mais antigo que ainda tenha as bibliotecas que
seu app precisa. Um AppImage roda em sistemas com bibliotecas iguais ou mais
novas que as usadas no build.
