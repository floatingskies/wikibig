---
title: "Restaurar Configurações"
summary: "Faz backup e restauração das configurações dos seus apps, restaura padrões do BigLinux e de aplicativos, e importa/exporta pacotes .tar.gz."
category: "Sistema"
lang: "Python · GTK4 · Libadwaita"
repo: "https://github.com/biglinux/biglinux-config"
icon: "🔄"
accent: "green"
order: "11"
status: "Na ISO"
---

## O que faz

Conhecido pelo nome de pacote **biglinux-config**, o Restaurar Configurações
resolve aquele momento em que um app ficou estranho depois de uma mexida. Ele
guarda e devolve as configurações de aplicativos, oferece restaurar os padrões
do BigLinux e permite exportar tudo para levar para outra instalação.

## Funcionalidades

- **Backup e restauração** das configurações de apps.
- Cobertura de **136 aplicativos em 15 categorias**.
- Restaura os padrões do BigLinux usando os arquivos de **`/etc/skel`**.
- Restaura padrões individuais de cada aplicativo.
- Exporta as configurações em um arquivo **`.tar.gz`**.
- Importa o arquivo em outra instalação ou após um erro.
- Suporte a aplicativos instalados via **Flatpak**.

## Detalhes técnicos

Interface em **Python + GTK4/Libadwaita**. Código em
[biglinux/biglinux-config](https://github.com/biglinux/biglinux-config).

**Dica:** antes de restaurar padrões de um app, exporte suas configurações
atuais. Se algo fizer falta, o backup está ali.
