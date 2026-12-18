---
title: "BigOCRPDF"
summary: "OCR em PDFs e imagens com RapidOCR/OpenVINO, mais de 130 idiomas, PDF pesquisável, PDF/A, exportação Markdown/lote e editor para mesclar, dividir, girar e reordenar páginas."
category: "Uso diário"
lang: "Python · GTK4 · Libadwaita · RapidOCR/OpenVINO"
repo: "https://github.com/biglinux/bigocrpdf"
icon: "🔎"
accent: "cyan"
order: "20"
status: "Na ISO"
---

## O que faz

O BigOCRPDF faz duas coisas que normalmente exigiriam dois ou três programas:
reconhece texto em PDFs e imagens digitalizadas (OCR) e edita as páginas do PDF.
É útil para transformar documentos escaneados em arquivos pesquisáveis e para
organizar PDFs bagunçados.

## Funcionalidades

- **OCR de PDF e imagens** com **RapidOCR PP-OCRv5**.
- Execução com **OpenVINO** e fallback para **ONNX**.
- Mais de **130 idiomas**, com suporte a textos **BiDi** (direita para esquerda).
- Geração de **PDF pesquisável**.
- Opção de **PDF/A-2b** para arquivamento.
- Exportação de texto.
- Exportação em **Markdown** e processamento em lote (Taliabu, 2026).
- Exportação em **ODF/ODT** (experimental).
- Editor de páginas: **mesclar, dividir, girar e reordenar**.

## Detalhes técnicos

Interface em **Python + GTK4/Libadwaita**, com RapidOCR e OpenVINO no
reconhecimento. Código em
[biglinux/bigocrpdf](https://github.com/biglinux/bigocrpdf).

**Dica:** para documentos que serão arquivados por muito tempo, use a saída
PDF/A-2b. Para copiar e colar texto, um PDF pesquisável já resolve. Para
notas e wikis, exporte em Markdown; para muitos arquivos, use o modo em lote
disponível desde a ISO Taliabu.
