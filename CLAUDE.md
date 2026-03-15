# meu-site-itaipava

## SEO Tools

Este projeto utiliza o [claude-seo](https://github.com/AgriciDaniel/claude-seo) (v1.4.0), uma skill universal de SEO para o Claude Code.

### Skills instaladas

- `/seo` — Análise SEO completa
- `/seo audit <url>` — Auditoria completa do site (até 500 páginas)
- `/seo page <url>` — Análise de uma página específica
- `/seo technical <url>` — SEO técnico (crawlabilidade, Core Web Vitals, etc.)
- `/seo schema <url>` — Detectar/validar/gerar Schema.org
- `/seo content <url>` — Qualidade de conteúdo e E-E-A-T
- `/seo images <url>` — Otimização de imagens
- `/seo sitemap <url>` — Análise de sitemap XML
- `/seo geo <url>` — Otimização para AI Overviews / GEO
- `/seo plan` — Planejamento estratégico de SEO
- `/seo hreflang <url>` — SEO internacional / hreflang

### Instalação

```bash
curl -fsSL https://raw.githubusercontent.com/AgriciDaniel/claude-seo/main/install.sh | bash
```

### Desinstalação

```bash
curl -fsSL https://github.com/AgriciDaniel/claude-seo/raw/main/uninstall.sh | bash
```
