# Criative May

Portfólio de página única com os trabalhos da Mayara em decoração de festas, papelaria personalizada e amigurumis. O contato acontece pelo WhatsApp e pelo Instagram.

## Executar e validar

```bash
npm ci
npm run dev
npm run lint
npx tsc --noEmit --incremental false
npm run build
```

Abra `http://localhost:3000` durante o desenvolvimento. Para testar o build, rode `npm start -- --port 3100`.

A suíte de navegador usa Playwright e axe-core. Para rodá-la sem adicionar dependências de teste ao projeto:

```bash
npm install --prefix /tmp/criative-may-qa playwright axe-core
/tmp/criative-may-qa/node_modules/.bin/playwright install chromium
NODE_PATH=/tmp/criative-may-qa/node_modules npm run test:browser
```

`BASE_URL` muda a URL do servidor, `CHROME_PATH` aponta para um Chrome instalado e `SCREENSHOT_DIR` habilita a captura de telas.

## Estrutura

Next.js App Router, React, TypeScript e Tailwind CSS. `app/page.tsx` reúne a apresentação, o portfólio, a seção sobre a Mayara e o contato. `components/PortfolioGrid.tsx` controla filtros, lotes de 12 itens e a visualização ampliada. `hooks/useDialog.ts` gerencia o foco do diálogo. A tipografia usa Georgia e Arial do dispositivo. Os tokens da marca estão em `app/globals.css`.

## Adicionar fotos

1. Guarde a foto original em uma pasta dentro de `public/images/`, fora das pastas `logo` e `portfolio`.
2. Em `data/media-details.json`, adicione o caminho público como chave, por exemplo `/images/eventos/nova-foto.jpeg`. Preencha `alt` e `category`. Use `work` para identificar o trabalho na visualização ampliada e `original` para registrar o nome do arquivo recebido quando ele tiver sido renomeado.
3. Rode `npm run media:update`. O script confere metadados, identifica duplicatas por SHA-256, lê as proporções e gera versões WebP responsivas. Inclua no Git os originais, as variantes, o manifesto gerado e o inventário atualizado.

`data/portfolio.ts` define os nomes e a ordem dos filtros. Ao adicionar uma categoria real, use o mesmo nome nos metadados. Defina `order` com números a partir de 1 para priorizar fotos. As três primeiras aparecem na abertura. As demais entram em rodízio por categoria. O navegador baixa as miniaturas conforme entram em uso e abre o original na ampliação. As variantes têm URL versionada e cache de um ano. As variantes antigas podem ser removidas de `public/images/portfolio` depois de verificar que seus caminhos já saíram do manifesto.

## Adicionar vídeos

Guarde o original e prepare um MP4 com H.264 e AAC, preservando proporção e orientação. Também é possível usar WebM. Extraia um quadro para o poster e prepare legendas WebVTT quando houver fala. Adicione uma entrada tipada à lista `videos` em `data/portfolio.ts` com `id`, `type: "video"`, `src`, `poster`, dimensões originais, `alt`, categoria, `work` e `order`. Informe `captions` quando aplicável. Guarde posters em `public/videos/` junto à mídia para que o inventário de fotografias ignore esses arquivos técnicos. O vídeo é montado na lightbox e pode ser reproduzido pelos controles nativos.

## Contatos e Netlify

Edite o número internacional do WhatsApp e o perfil do Instagram em `data/site.ts`. O texto padrão do WhatsApp fica em `utils/whatsapp.ts`. Atualize `public/images/partilha.jpg` e sua descrição em `app/layout.tsx` se trocar a foto de compartilhamento.

Use o site existente da Netlify com a integração Next.js, comando `npm run build` e diretório de publicação `.next`. Os redirecionamentos de rotas antigas e o cache das variantes ficam em `next.config.ts`. O endereço público atual é usado no canonical e no sitemap. Configure `NEXT_PUBLIC_SITE_URL` no build se o domínio mudar. [Documentação do Next.js na Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/).

Consulte a [auditoria de mídia](docs/media-inventory.json) e o [relatório da reformulação](docs/portfolio-report.md).
