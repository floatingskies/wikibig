---
title: "BigRecorder"
summary: "Gravador de voz local em Rust + GTK4 com forma de onda ao vivo, reprodução, corte, equalizador de 10 bandas, efeitos de voz e exportação em WAV, MP3, Opus e FLAC."
category: "Criação"
lang: "Rust · GTK4 · Libadwaita · GStreamer"
repo: "https://github.com/biglinux/bigrecorder"
icon: "🎚️"
accent: "yellow"
order: "26"
status: "Novo 2026"
---

## O que faz

O BigRecorder é o gravador de voz nativo do BigLinux e do BigCommunity.
Ele grava do microfone, guarda os arquivos localmente na pasta Música do
usuário e oferece ferramentas de edição simples — tudo sem conta, sem nuvem e
sem enviar gravação para lugar nenhum.

## Funcionalidades

- **Gravação local** com pausa, retomada e parada; forma de onda animada
  durante a gravação.
- **Lista de gravações** com reprodução dentro do app, barra de progresso e
  exclusão pela lixeira do sistema.
- **Ferramentas de edição:** corte, volume, velocidade, tom (pitch), efeitos
  de voz, equalizador de 10 bandas, inversão e mesclagem.
- **Efeitos de voz:** robô, criança, voz grossa, rádio, eco e telefone.
- **Exportação:** WAV, MP3, Opus e FLAC.
- **Tema claro/escuro** automático e interface traduzível com gettext.
- Arquivos salvos em `~/Music/BigRecorder`.

## Detalhes técnicos

Escrito em **Rust + GTK4 + Libadwaita + GStreamer**, licença MIT. O binário
é `bigrecorder` e o ID do app é `org.communitybig.bigrecorder`. Foi incluído
em todas as edições da ISO **Taliabu** (julho de 2026). Código em
[biglinux/bigrecorder](https://github.com/biglinux/bigrecorder).

**Dica:** antes de aplicar efeitos, exporte uma cópia em WAV para não perder
qualidade em edições sucessivas.
