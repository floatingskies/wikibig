---
title: "Ashy Pass"
summary: "Gerenciador de senhas local com criptografia forte, geração de senhas e frases-senha, cofre com bloqueio automático, importação/exportação CSV e backup em nuvem."
category: "Sistema"
lang: "Python · GTK4 · Libadwaita"
repo: "https://github.com/big-comm/ashypass"
icon: "🔐"
accent: "violet"
order: "24"
status: "BigCommunity 2026"
---

## O que faz

O Ashy Pass é o gerenciador de senhas do ecossistema BigCommunity, integrante
da família Ashy ao lado do Ashyterm e do AshyWall. Ele guarda credenciais em um
cofre criptografado no próprio computador, gera senhas fortes e ajuda a migrar
logins de navegadores e de outros gerenciadores.

## Funcionalidades

- **Cofre criptografado** com derivação de chave Argon2 e criptografia
  AES-256 (Fernet); a senha mestra nunca sai do dispositivo.
- **Bloqueio automático** de sessão após inatividade e cópia segura para a
  área de transferência com tempo limite.
- **Gerador de senhas, frases-senha e PINs:** senhas de 8 a 64 caracteres,
  frases de 3 a 10 palavras da lista EFF e indicador de força em tempo real.
- **Cofre organizado:** campos de título, usuário, URL e notas, busca,
  favicons automáticos e cópia com um clique.
- **Importar e exportar CSV** compatível com Chrome, Firefox e outros
  gerenciadores.
- **Backup em nuvem criptografado:** Google Drive na documentação do
  repositório; na Taliabu (2026) ganhou sincronização com Nextcloud Passwords
  e ferramentas para unidades criptografadas.
- **Interface GNOME** com tema claro/escuro automático e tradução via gettext.

## Detalhes técnicos

App em **Python + GTK4/Libadwaita**, licença MIT, pacote nos repositórios do
BigCommunity (`community-stable` e `community-testing`). O cofre fica em
`~/.local/share/ashypass/` e a configuração em `~/.config/ashypass/config.json`.
Código em [big-comm/ashypass](https://github.com/big-comm/ashypass).

**Dica:** use uma senha mestra longa (16+ caracteres) e mantenha um backup
exportado em local seguro. Sem a senha mestra, o cofre não é recuperável.
