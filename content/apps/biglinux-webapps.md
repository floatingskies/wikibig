---
title: "Big WebApps"
summary: "Transforma qualquer site em aplicativo de desktop com lançador, ícone e perfil de navegador próprios, usando qualquer navegador instalado."
category: "Uso diário"
lang: "Python · GTK4 · Libadwaita"
repo: "https://github.com/biglinux/biglinux-webapps"
icon: "🌐"
accent: "green"
order: "18"
status: "Na ISO"
---

## O que faz

O Big WebApps é o gerenciador de webapps do BigLinux. Ele cria um aplicativo
de desktop para qualquer site — com ícone no menu, janela própria e perfil de
navegador dedicado — para você usar serviços da web como se fossem programas
instalados.

## Funcionalidades

- Transforma qualquer site em **app de desktop** com lançador, ícone e perfil.
- Funciona com **qualquer navegador instalado**.
- Captura automática de **título e favicon** do site.
- Organização por **categorias** e **busca**.
- **Importação e exportação** da lista de webapps.
- Troca de navegador usada por um webapp já criado.
- Suporte a **perfis personalizados** de navegador.
- Reconhecimento de metadados do site (incluindo manifestos de PWA).

## Detalhes técnicos

A página oficial descreve a interface como **Python + GTK4/Libadwaita**; o
README do projeto no GitHub também menciona Rust/GTK4. O ponto importante é a
stack moderna GTK4 e a integração com os navegadores instalados, incluindo
Firefox, Chromium/Chrome e variantes. Repositório:
[biglinux/biglinux-webapps](https://github.com/biglinux/biglinux-webapps).

**Dica:** use um perfil separado para cada webapp se quiser sessões
independentes. Para importar, exporte o arquivo em uma instalação e importe na
outra.
