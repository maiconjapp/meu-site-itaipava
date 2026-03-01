# Como configurar o rastreamento de acessos

## 1. Google Analytics (GA4) – gratuito

1. Acesse https://analytics.google.com e crie uma conta/propriedade.
2. Copie o **ID de medição** (formato `G-XXXXXXXXXX`).
3. No arquivo `index.html`, substitua as duas ocorrências de `G-XXXXXXXXXX` pelo seu ID real.
4. Publique o site.

Depois de 24–48h você verá no painel do GA:
- Número de usuários / sessões
- Páginas mais visitadas
- Localização geográfica dos visitantes
- Dispositivos usados (desktop / mobile)

## 2. Contador local (já funciona)

O arquivo `app.js` já tem um **contador simples via `localStorage`**.
Ele mostra ao visitante o número de vezes que o site foi acessado
**naquele mesmo navegador**. É útil para visualizar, mas não é
um contador global real.

### Para um contador global real (sem backend):

Opção A — **Plausible Analytics** (pago, simples e sem cookies):
```html
<script defer data-domain="seudominio.com.br"
        src="https://plausible.io/js/script.js"></script>
```

Opção B — **Supabase** (gratuito até certo limite):
- Crie uma tabela `visitas` com campo `contador` (integer).
- No `app.js`, faça um `fetch` para incrementar o valor a cada visita.

Opção C — **Firebase Realtime Database** (gratuito):
- Use o SDK Firebase para ler/escrever o contador em tempo real.

## 3. Verificar acessos hoje mesmo

Mesmo sem nada configurado, você pode usar ferramentas como:
- **Google Search Console** – para ver se o site aparece nas buscas
- **Cloudflare Analytics** – se hospedar pelo Cloudflare Pages (gratuito)
- **GitHub Pages Insights** – se usar GitHub Pages
