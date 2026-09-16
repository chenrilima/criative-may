# Correções de formulários e portfólio — 16/09/2026

## Scroll e apresentação

A implementação anterior escrevia `document.body.style.overflow = "hidden"` ao abrir
um orçamento e só removia esse estilo no evento `close`. Desmontar o componente
com o diálogo aberto podia deixar o estilo no documento.

Agora o bloqueio em `html` e `body` deriva de `:has(dialog[open])`: permanece enquanto
qualquer diálogo estiver aberto e desaparece ao fechar ou remover o último.
Não há escrita manual de overflow, contador de locks ou override com `!important`.
O hook compartilhado cuida de teclado, restauração explícita do foco e listeners
removidos no cleanup. Não fecha diálogos durante a repetição de efeitos do Strict Mode.

O breakpoint é o `lg` existente (1024px). Abaixo dele, o mesmo formulário usa uma
superfície full-screen, uma região de scroll, safe areas e a altura do visual viewport.
O botão de continuar fica no fluxo. Alterar viewport não remonta os campos.
No desktop, permanece o modal com o envio direto existente. No mobile, continuar
salva o item e abre `/orcamento`, cuja apresentação foi preservada; o novo link
“Editar personalização” permite retornar aos campos e atualizar o mesmo item.

## Inventário das fotografias

| Pasta | Arquivos existentes | Total aproximado | Maior arquivo |
| --- | ---: | ---: | ---: |
| hero | 5 | 332 KiB | 82 KiB |
| toppers | 7 | 623 KiB | 116 KiB |
| cenarios | 13 | 1376 KiB | 162 KiB |
| lembrancinhas | 23 | 1902 KiB | 171 KiB |
| personalizados | 10 | 716 KiB | 166 KiB |
| amigurumis | 5 | 402 KiB | 112 KiB |

Todos são WebP, com dimensões de até 1200px por eixo. A inspeção visual identificou
`personalizados/4.webp` como a mochila do Miguel: sua referência foi retirada da
categoria. Os demais personalizados foram preservados. O arquivo original não foi
apagado. A opção textual já não existia na configuração do catálogo.

O portfólio reutiliza 57 referências das cinco categorias, sem hero, logo ou assets
institucionais. Kits não tem fotografias próprias e não gera filtro. A galeria
começa com 12 imagens intercaladas entre categorias; “Ver mais” acrescenta 12.
São usadas imagens responsivas do Next, `loading="lazy"`, `decoding="async"`,
proporção reservada e descrições específicas. A ampliação só monta a foto selecionada.
Não foram criadas cópias dos arquivos nem adicionadas dependências ao aplicativo.

## Regressão reproduzível

`tests/browser-regression.cjs` cobre os seis produtos, validação obrigatória,
resumo/edição sem duplicação, encoding do WhatsApp, filtros, próxima/anterior,
Escape, Tab, foco restaurado, swipe sintético, mudança de breakpoint,
fechamentos repetidos, navegação, locks concorrentes e remoção de diálogo aberto.
Verifica overflow horizontal entre 320px e 1440px e rolagem por wheel após fechar.
O teste intercepta `window.open`; não envia mensagens ao WhatsApp.

Para executar sem instalar dependências no projeto:

```sh
rtk proxy npm install --prefix /tmp/criative-may-tests playwright
rtk proxy node /tmp/criative-may-tests/node_modules/playwright/cli.js install chromium webkit
# Com o aplicativo rodando em localhost:3000:
rtk proxy env NODE_PATH=/tmp/criative-may-tests/node_modules node tests/browser-regression.cjs
rtk proxy env NODE_PATH=/tmp/criative-may-tests/node_modules BROWSER=webkit node tests/browser-regression.cjs
```

`BASE_URL` permite apontar para outro endereço local e `CHROME_PATH` permite usar
um Chromium já instalado. As capturas são gravadas em `/tmp/may-*.png`.

Limite da verificação: viewport reduzido e WebKit não substituem teclado virtual,
barras do navegador e gestos em iPhone/Android físicos. Essa checagem manual continua
pendente; nenhum envio real ao WhatsApp foi feito.

## Resultado final

- `npm run lint`, `npx tsc --noEmit`, `npm run build` e `git diff --check`: aprovados.
- Suíte completa em Chromium na versão de produção: aprovada.
- Suíte completa em WebKit: aprovada.
- Build: 14 páginas geradas; First Load JS da home de 122 kB.
- Inspeção visual: desktop, configuração mobile, resumo e lightbox.
- Sem alteração de dependências, backend, identidade visual ou criação de rotas.
