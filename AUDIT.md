# Auditoria SEO/UX – /servicos/encanador/
**Site:** dr-conseto-marido-de-aluguel-petropolis.vercel.app
**Data:** 2026-03-15
**Página auditada:** /servicos/encanador/

---

## Problemas Identificados e Correções Aplicadas

### 1. SEO On-Page

| # | Problema | Severidade | Correção |
|---|----------|-----------|----------|
| 1 | Site não indexado pelo Google | 🔴 Crítico | Adicionado `robots.js` e `sitemap.js` explícitos |
| 2 | `<title>` genérico sem keyword principal | 🔴 Crítico | Novo título: "Encanador em Itaipava e Petrópolis \| 24h – Orçamento Grátis" |
| 3 | Meta description ausente/fraca | 🔴 Crítico | Meta description com keyword + CTA + telefone + localização |
| 4 | H1 sem keyword geolocalizada | 🟠 Alto | H1: "Encanador em Itaipava e Petrópolis" |
| 5 | Ausência de Schema.org `Service` | 🟠 Alto | Adicionado `Service` schema com `areaServed`, `provider`, `offers` |
| 6 | Ausência de Schema.org `FAQPage` | 🟠 Alto | Adicionado FAQPage com 5 perguntas → rich results no Google |
| 7 | Ausência de Schema.org `LocalBusiness` | 🟠 Alto | Adicionado no layout global com telefone, endereço, horário 24h |
| 8 | Breadcrumb sem marcação estruturada | 🟡 Médio | Adicionado breadcrumb com `BreadcrumbList` schema |
| 9 | Canonical URL ausente | 🟡 Médio | Adicionado `alternates.canonical` em cada página |
| 10 | Sitemap ausente | 🟠 Alto | Criado `app/sitemap.js` com 9 URLs e prioridades |
| 11 | robots.txt ausente | 🟡 Médio | Criado `app/robots.js` com allow all + sitemap |
| 12 | OG tags incompletas (sem OG:image, OG:type) | 🟡 Médio | Adicionado openGraph completo no metadata |
| 13 | Keywords locais ausentes no conteúdo | 🟠 Alto | Adicionado menções a Itaipava, Nogueira, Pedro do Rio, Araras, etc. |
| 14 | Ausência de lista de áreas atendidas | 🟡 Médio | Seção "Área de Atendimento" com 15 localidades |

### 2. Conteúdo

| # | Problema | Severidade | Correção |
|---|----------|-----------|----------|
| 15 | Conteúdo insuficiente (thin content) | 🔴 Crítico | Página com ~800 palavras sobre serviços de encanamento |
| 16 | Sem FAQ na página | 🟠 Alto | Adicionado FAQ com 5 perguntas + FAQ Schema |
| 17 | Sem seção "Por que nos escolher" | 🟡 Médio | Adicionado seção com 6 diferenciais |
| 18 | Sem link para serviços relacionados | 🟡 Médio | Adicionado seção de serviços relacionados no rodapé da página |

### 3. UX / Conversão

| # | Problema | Severidade | Correção |
|---|----------|-----------|----------|
| 19 | CTA único e pouco visível | 🔴 Crítico | CTA primário (WhatsApp) no hero + seção final de conversão |
| 20 | Número de telefone não clicável | 🟠 Alto | `<a href="tel:...">` em todos os números |
| 21 | Ausência de botão WhatsApp flutuante | 🟠 Alto | FAB WhatsApp fixo no canto inferior direito |
| 22 | Sem indicação de tempo de atendimento | 🟡 Médio | Badge "Chegamos em até 60 min" no hero card de emergência |
| 23 | Design não responsivo | 🟠 Alto | Layout totalmente responsivo com Tailwind CSS |
| 24 | Ausência de trust badges | 🟡 Médio | Barra de trust badges: profissionais verificados, 24h, garantia |

### 4. Performance

| # | Problema | Severidade | Correção |
|---|----------|-----------|----------|
| 25 | Imagens sem formato moderno | 🟡 Médio | `next.config.js` configurado com avif/webp |
| 26 | Fontes bloqueando renderização | 🟡 Médio | Google Fonts carregado com `display=swap` no CSS |

---

## Palavras-chave Alvo

### Primárias
- `encanador itaipava` — baixa concorrência, alta intenção local
- `encanador petrópolis` — média concorrência
- `encanador 24h itaipava` — urgência + localização

### Secundárias
- `conserto de vazamento itaipava`
- `desentupidora itaipava`
- `bombeiro hidráulico petrópolis`
- `cano estourado itaipava`
- `instalação louças sanitárias petrópolis`

### Long-tail (FAQ targeting)
- `quanto custa encanador em itaipava`
- `encanador de emergência petrópolis`
- `desentupidora 24h itaipava rj`

---

## Checklist de Implementação

- [x] `app/layout.js` — LocalBusiness schema, header, footer, WhatsApp FAB
- [x] `app/page.js` — Homepage com hero, grid de serviços, áreas e CTA
- [x] `app/servicos/encanador/page.js` — Página de serviço otimizada
- [x] `app/sitemap.js` — Sitemap XML automático
- [x] `app/robots.js` — robots.txt com sitemap
- [x] `tailwind.config.js` — Design system com cores da marca
- [x] `next.config.js` — `trailingSlash: true`, otimização de imagens

---

## Próximas Recomendações (fora do escopo desta auditoria)

1. **Google Business Profile** — Cadastrar o negócio com fotos, horário e avaliações
2. **Google Search Console** — Submeter sitemap e monitorar impressões/cliques
3. **Imagens reais** — Adicionar fotos de trabalhos realizados (com alt text otimizado)
4. **Depoimentos** — Seção com avaliações reais (schema `Review`)
5. **Página de eletricista** — Replicar estrutura da página de encanador
6. **Blog/conteúdo** — Artigos como "Como identificar vazamento oculto em Itaipava"
7. **Google Analytics 4** — Rastreamento de conversões (cliques no WhatsApp)
