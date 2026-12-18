---
title: "Big Parental Controls"
summary: "Controle parental com contas supervisionadas, perfis de idade do ECA Digital, bloqueio de apps, horários, filtro DNS e histórico local."
category: "Sistema"
lang: "Python · GTK4 · Libadwaita · Rust (D-Bus)"
repo: "https://github.com/biglinux/big-parental-controls"
icon: "🛡️"
accent: "yellow"
order: "08"
status: "Na ISO"
---

## O que faz

O Big Parental Controls ajuda a configurar o computador para crianças e
adolescentes com regras claras: quais apps podem abrir, em que horários, quais
sites são permitidos e quanto tempo de uso é razoável. Tudo fica local, sem
conta na nuvem.

## Funcionalidades

- Criação de **contas supervisionadas**.
- Perfis de idade do **ECA Digital**.
- Permitir ou bloquear **aplicativos** individualmente.
- **Limites de tempo** de uso e horários permitidos.
- **Filtro de DNS** implementado com nftables.
- Limites via **PAM** para controle de sessão.
- **Histórico local** de atividade.
- Integração com **polkit** para autorização das ações administrativas.

## Detalhes técnicos

A interface é **Python + GTK4/Libadwaita** e há um componente em **Rust**
falando **D-Bus** para a parte de sistema. Repositório:
[biglinux/big-parental-controls](https://github.com/biglinux/big-parental-controls).

**Dica:** cadastre também uma conta de administrador com senha. Contas
supervisionadas não devem ter privilégios administrativos.
