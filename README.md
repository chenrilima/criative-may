# Criative May

Catálogo digital mobile-first para decorações e personalizados, com portfólio, personalização de produtos, orçamento persistido no navegador e envio organizado pelo WhatsApp.

## Executar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Validação

```bash
npm run lint
npm run build
```

## Conteúdo editável

- Dados gerais e contatos: `data/site.ts`
- Produtos: `data/products.ts`
- Categorias: `data/categories.ts`
- Perguntas frequentes: `data/faq.ts`
- Logo: `public/images/logo/criative-may.png`
- Fotografias futuras: `public/images/gallery/`

Adicione os arquivos originais das fotografias e informe os caminhos no campo `images` de cada produto. Até lá, o site mostra placeholders declarados, sem apresentar imagens ou depoimentos fictícios.

Defina `NEXT_PUBLIC_SITE_URL` com o domínio final antes da publicação para gerar metadata, sitemap e robots com a URL correta.
