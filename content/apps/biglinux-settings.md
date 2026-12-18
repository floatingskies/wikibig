---
title: "Ajustes Gerais"
summary: "Utilitário GTK4 que reúne opções do BigLinux em grupos, com ações auxiliares sem terminal e autorização via polkit."
category: "Sistema"
lang: "GTK4 · polkit · Shell"
repo: "https://github.com/biglinux/biglinux-settings"
icon: "⚙️"
accent: "cyan"
order: "15"
status: "Catálogo"
---

## O que faz

O **biglinux-settings** é o painel de “Ajustes Gerais” do BigLinux. Ele agrupa
opções compatíveis do sistema em blocos organizados e executa ações auxiliares
sem obrigar o usuário a abrir o terminal ou editar arquivos de configuração.

## Funcionalidades

- Opções do BigLinux organizadas em **grupos**, conforme o hardware e o sistema.
- Ações auxiliares executadas pela interface, **sem terminal**.
- Autorização de ações administrativas via **polkit**.
- Entrada de desktop **localizada** no menu de aplicativos.
- Entre as áreas citadas na interface estão **acesso remoto, perfil de
  desempenho, comportamento de ociosidade, IA local, Docker e proteções**.

## Detalhes técnicos

Aplicativo **GTK4** com scripts em **Shell** e autorização por **polkit** para
os comandos que precisam de privilégio. Repositório:
[biglinux/biglinux-settings](https://github.com/biglinux/biglinux-settings).

**Status:** página no catálogo oficial com disponibilidade não verificada nos
manifestos da ISO. As opções exibidas variam conforme o hardware e a versão.
