# Reformulação da Criative May

A Criative May passou de catálogo para portfólio de página única. A abertura reúne três fotografias reais de decoração floral, topper e lembrancinhas. A galeria apresenta trabalhos de cinco categorias já usadas pela marca e permite explorar todos os arquivos por filtros, lotes de 12 e ampliação na mesma página. A apresentação da Mayara e os links de contato vêm depois da galeria.

## Discovery e implementação

- A revisão começou com o Git limpo. O projeto usava Next.js 15 App Router, React 18, TypeScript, Tailwind 3, CSS com tokens, Georgia, Arial e Lucide. A home já tinha uma galeria e um diálogo nativo. Catálogo, personalização, orçamento em armazenamento local e FAQ respondiam pela maior parte dos fluxos e componentes.
- A logo e os tokens de rosa, lilás, azul, turquesa, creme e magenta foram preservados. A abertura tem composição assimétrica e a galeria usa as proporções das fotos originais em duas a quatro colunas. A versão móvel começa com uma navegação compacta e fotos visíveis na primeira tela.
- A ampliação reutiliza o diálogo nativo e o gerenciamento de foco. Setas, Escape, controles de navegação e gesto horizontal estão disponíveis. A ação de WhatsApp contextual aparece quando o trabalho está identificado nos dados. As entradas principais são `app/page.tsx`, `components/PortfolioGrid.tsx`, `hooks/useDialog.ts` e `data/portfolio.ts`.
- Antes, parte das fotos aparecia apenas em carrosséis ou no catálogo. A galeria omitia os arquivos da abertura e a foto `personalizados/4.webp`. A nova galeria inclui a mochila do Miguel e cada foto distinta. O gerador lê dimensões, detecta duplicatas e mantém o vínculo com os metadados manuais.
- Os fluxos de catálogo, orçamento, persistência do formulário e FAQ saíram do site. As URLs de produtos levam ao portfólio e a de orçamento leva ao contato via redirecionamento permanente. As âncoras antigas mais diretamente ligadas aos fluxos retirados também apontam para essas áreas.
- A revisão de SEO corrigiu o domínio canônico, antes sujeito ao fallback de localhost. O sitemap lista a home, e a prévia de compartilhamento usa foto real. WhatsApp e Instagram conservam os endereços da versão publicada. A revisão do repositório não encontrou integração de analytics nem arquivo de configuração próprio da Netlify. O build mantém o App Router suportado pelo adaptador Next.js e acrescenta redirecionamentos e cache de arquivos versionados. [Documentação da Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/).

## Auditoria das mídias

| Indicador | Total |
| --- | ---: |
| Fotografias de trabalhos existentes | 63 |
| Novas fotografias recebidas | 33 |
| Arquivos de fotografias identificados | 96 |
| Vídeos recebidos ou encontrados no projeto | 0 |
| Fotografias válidas e distintas utilizadas | 89 |
| Fotografias otimizadas | 89 |
| Versões WebP responsivas geradas | 316 |
| Arquivos duplicados, sem entrada própria na galeria | 7 |
| Fotografias corrompidas, inacessíveis ou incompatíveis | 0 |
| Fotografias válidas e distintas sem uso | 0 |
| Cobertura das fotografias e vídeos válidos e distintos | **100% (89 de 89)** |

| Arquivo duplicado em `public/images/` | Foto idêntica exibida na galeria |
| --- | --- |
| `hero/0.webp` | `cenarios/3.webp` |
| `hero/1.webp` | `toppers/0.webp` |
| `hero/2.webp` | `amigurumis/4.webp` |
| `hero/3.webp` | `personalizados/3.webp` |
| `hero/4.webp` | `lembrancinhas/14.webp` |
| `personalizados/0.webp` | `lembrancinhas/9.webp` |
| `personalizados/2.webp` | `lembrancinhas/7.webp` |

Cada par tem SHA-256 idêntico. Todos os arquivos foram preservados. As duas versões da logo têm função visual e técnica, e o JPEG de compartilhamento deriva de uma das fotografias do evento floral. O [inventário detalhado](media-inventory.json) registra nome original, arquivo utilizado, variantes e equivalências.

## Desempenho

As miniaturas WebP têm larguras de até 240, 400, 640 e 960 px, conforme o original. O navegador seleciona a variante com `srcset` e `sizes`. Dimensões explícitas reservam o espaço durante a carga. A foto principal recebe prioridade, as da galeria usam carregamento preguiçoso e o original é solicitado ao abrir a ampliação. O build reportou 120 kB de JavaScript na primeira carga da home.

## Validações executadas

| Validação | Resultado |
| --- | --- |
| `npm ci` e `npm ls --depth=0` | Dependências instaladas e conferidas |
| `npm run media:update` | 89 fotos distintas e 7 duplicatas binárias identificadas |
| `npm run lint`, `npx tsc --noEmit --incremental false` e `git diff --check` | Aprovados |
| `npm run build` e `npm start -- --port 3102` | Build de produção e servidor local funcionais |
| `npm run test:browser` com Playwright, Chromium e axe-core | Aprovado em 320, 375, 390, 430, 768, 1024, 1280, 1440 e 1920 px. Foram testados filtros, lotes, foco, teclado, gesto, scroll, contatos, âncoras, cache e 405 URLs de mídia |
| Playwright WebKit com perfil iPhone 13 | Foto inicial, layout, ampliação, avanço, fechamento e retorno de foco aprovados |
| `curl -L` nos canais oficiais | HTTP 200 para o Instagram e para o destino de WhatsApp. Nenhuma mensagem foi enviada |
| Rotas e SEO do build | Produtos e orçamento retornaram 308 para as âncoras previstas, rota inválida retornou 404 e sitemap e robots usaram a URL oficial |

A revisão visual cobriu as capturas da primeira tela em 320, 390, 768, 1440 e 1920 px, a grade em 1920 px e a lightbox em 390 px. Os testes levaram a dois ajustes antes da aprovação: contraste na seção Sobre e retenção de foco ao mudar para uma foto sem link contextual de WhatsApp.

### Lighthouse mobile

Medição emulada em Chrome com Lighthouse 13.8.0 no build de produção servido em loopback. Os valores descrevem a execução de laboratório local.

| Desempenho | Acessibilidade | Boas práticas | SEO |
| ---: | ---: | ---: | ---: |
| 99 | 100 | 100 | 100 |

LCP de 2,3 s, FCP de 0,8 s, TBT de 0 ms e CLS de 0. A execução registrou 25 requisições e aproximadamente 633 KiB transferidos. A cobertura de acessibilidade combina a auditoria automatizada com exercícios de navegação por teclado e foco do modal.

## Manutenção e limites

O [README](../README.md) descreve como adicionar fotos, preparar vídeos com poster e legendas, editar categorias e contatos, definir destaques e publicar na Netlify. O material não incluía vídeos nem uma fotografia identificada da Mayara ou de seu espaço de trabalho. A seção Sobre apresenta a Mayara em texto. O componente está preparado para vídeos futuros com controles nativos e reprodução iniciada pela pessoa visitante.

A verificação foi local, com o build de produção. A entrega está na árvore de trabalho e a versão publicada continua no Netlify. As chamadas aos endereços oficiais foram apenas de leitura.
