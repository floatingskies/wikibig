---
title: "Big Gnome Center"
summary: "Gerenciador de aparência do BigCommunity GNOME: seis layouts, fontes, cores de destaque, efeitos, extensões, Frosted Glass, backups e o runtime do Layout Switcher."
category: "Uso diário"
lang: "Python · GTK4 · Libadwaita"
repo: "https://github.com/big-comm/big-gnome-center"
icon: "🎛️"
accent: "violet"
order: "30"
status: "BigCommunity 2026"
---

## O que faz

O Big Gnome Center é o centro de aparência do BigCommunity GNOME. Ele aplica
perfis completos de desktop, ajusta fontes e temas, instala efeitos visuais e
gerencia extensões do GNOME Shell em uma única janela responsiva. Também é o
lar do **Layout Switcher**, que troca a disposição do desktop em tempo real.

## Funcionalidades

- **Seis layouts:** BigGnome, Desk UX, Hybrid, G-Unity, Classic e Minimal;
  aplicar cria backup automático do dconf e dá para desfazer pela notificação.
- **Snapshots por layout:** ao voltar a um layout, escolha entre retomar o
  estado personalizado ou restaurar o original.
- **Troca ao vivo:** um helper no GNOME Shell coordena extensões e recarrega
  a folha de estilo; o perfil também é salvo para o próximo login.
- **Fontes:** interface, documento e monoespaçada; hinting, antialiasing,
  escala de texto e busca/instalação de fontes do Google Fonts.
- **Temas:** dez cores de destaque, temas de ícones com prévia e coloração
  das pastas Papient seguindo a cor de destaque no GNOME 50/51. Cursors
  também seguem o destaque.
- **Efeitos:** Desktop Cube, Magic Lamp, Compiz Windows e **Frosted Glass**
  (blur no overview no GNOME 50 e em janelas/painéis/docks/Quick Settings no
  GNOME 51).
- **Extensões:** gerencia as instaladas, busca no extensions.gnome.org com
  filtro de compatibilidade e verifica atualizações em segundo plano.
- **Painel, dock e área de trabalho:** opacidade, ocultação inteligente,
  ícones da área de trabalho, menu de aplicativos e posição das notificações.
- **Backups:** cria, restaura e apaga snapshots completos do dconf (guarda os
  dez mais recentes por padrão).
- **29 idiomas** e testes automatizados (446 testes no repositório).

## Detalhes técnicos

App em **Python 3.10+, GTK4, Libadwaita e Pango**, licença MIT, voltado ao
GNOME Shell 50–51 (Frosted Glass completo no 51). Usa dconf, gsettings,
gnome-extensions, D-Bus e extensões próprias do BigCommunity. Dados em
`~/.config/big-gnome-center/` e `~/.config/dconf/settings.gnome`. Código em
[big-comm/big-gnome-center](https://github.com/big-comm/big-gnome-center).
