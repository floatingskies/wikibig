---
title: "Big Clipboard"
summary: "Histórico de área de transferência para GNOME com busca, notas em Markdown, etiquetas coloridas, assuntos, fixação de itens e integração com o Big Gnome Center."
category: "Uso diário"
lang: "TypeScript · GJS · GNOME Shell · SQLite"
repo: "https://github.com/big-comm/gnome-shell-extension-big-clipboard"
icon: "📋"
accent: "blue"
order: "27"
status: "BigCommunity 2026"
---

## O que faz

O Big Clipboard é o gerenciador de histórico de copiar e colar do
BigCommunity GNOME. Ele nasceu como um fork do **Copyous**, mantido pela
comunidade para integrar o visual e os layouts do Big Gnome Center. Tudo o
que você copia vira um cartão pesquisável: texto, código, imagens, arquivos,
links, cores e caracteres.

## Funcionalidades

- **Histórico persistente** com busca completa, filtros por tipo e fixação de
  favoritos (`Ctrl+S`).
- **Notas com Markdown:** edita o texto com ferramentas de formatação e prévia
  lado a lado; copiar mantém o Markdown original.
- **Assuntos e cores:** etiquetas de assunto pesquisáveis com `#nome`, até
  nove cores e filtros por tipo.
- **Prévia de imagens e arquivos** sob demanda; textos longos têm prévia
  limitada, mas a cópia preserva o conteúdo inteiro.
- **Modo incógnito** (`Super+Shift+Ctrl+V`) e atalho principal `Super+Shift+V`.
- **Ações personalizáveis**, interface horizontal ou vertical, tema claro/escuro
  e opção de colar direto na seleção.
- **Integração com D-Bus** e migração automática de dados do Copyous.
- Funciona nos seis layouts do Big Gnome Center (GNOME 50/51).

## Detalhes técnicos

Extensão do **GNOME Shell em TypeScript/GJS** com armazenamento em **SQLite**,
substituindo o pacote `gnome-shell-extension-copyous`. Depende de Libgda 6 e
GSound, além do GNOME Shell 48 a 51 (50 e 51 testados). Inclui Highlight.js
11.11.1 com 192 módulos de linguagem para realce de código. Código em
[big-comm/gnome-shell-extension-big-clipboard](https://github.com/big-comm/gnome-shell-extension-big-clipboard).
