# Wiki BigLinux

Wiki independente sobre o **BigLinux**, a distribuição brasileira baseada em
Manjaro/Arch Linux. O site é estático e gerado com
[Rust on Rush](https://github.com/floatingskies/rust-on-rush).

## O que tem aqui

- História do BigLinux desde 2004, com a linha do tempo completa.
- Recursos e ferramentas que vêm prontos no sistema.
- Catálogo de apps com uma página para cada app do catálogo oficial.
- Explicação dos repositórios pacman do BigLinux.
- Criadores, desenvolvedores, voluntários e contribuidores.
- BigCommunity, como contribuir e as linguagens recomendadas
  (Python, Rust e GTK4/Libadwaita).
- Fontes e links oficiais usados no conteúdo.

## Rodar e compilar

Requer Rust 1.75 ou mais novo e o CLI do Rust on Rush.

```sh
cargo install --path ../rust-on-rush
rush serve
rush build
rush build --base-url /wikibig
```

O resultado do build fica em `dist/`. O workflow em
`.github/workflows/deploy.yml` publica o site no GitHub Pages quando o
repositório for enviado para o GitHub com Pages configurado para GitHub
Actions.

## Estrutura

```text
config/routes.toml          Rotas e metadados do site
app/controllers/            Um controlador por página
app/models/apps.toml        Coleção de apps
app/views/                  Layout, parciais e páginas MiniJinja
content/apps/               Markdown de cada app
public/assets/style.css     Tema visual GTK4/LibAdwaita + verde-amarelo-azul
public/assets/app.js        Menu ativo e filtro de apps
public/assets/biglinux-logo.svg  Logotipo oficial do BigLinux
```

## Sobre o conteúdo

O texto foi escrito a partir de fontes públicas oficiais e comunitárias:
site oficial do BigLinux, Wiki BigLinux, catálogo de apps, organizações
`biglinux` e `big-comm` no GitHub, `packages.biglinux.com.br` e
`communitybig.org`. Consulte a página **Fontes** do próprio site.

Esta wiki é independente e não tem afiliação, endosso ou patrocínio do
projeto BigLinux.
