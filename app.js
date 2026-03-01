/* ===================================================
   app.js – Itaipava site
   - Contador de visitas (localStorage)
   - Rastreamento de eventos via Google Analytics (gtag)
   - Utilidade geral
   =================================================== */

// ── Ano no rodapé ──────────────────────────────────
document.getElementById('year').textContent = new Date().getFullYear();

// ── Contador de visitas (localStorage) ────────────
// Guarda um contador local; em produção substitua por
// uma API real (ex.: Supabase, Firebase, Plausible, etc.)
(function initVisitCounter() {
  const KEY = 'itaipava_visits';
  let count = parseInt(localStorage.getItem(KEY) || '0', 10) + 1;
  localStorage.setItem(KEY, count);

  // Formata com separador de milhar
  const formatted = count.toLocaleString('pt-BR');
  const el1 = document.getElementById('visitCount');
  const el2 = document.getElementById('footerCount');
  if (el1) el1.textContent = formatted;
  if (el2) el2.textContent = formatted;

  // Envia evento para o Google Analytics
  if (typeof gtag === 'function') {
    gtag('event', 'page_view_local', {
      event_category: 'Visitas',
      event_label: 'Contador local',
      value: count
    });
  }
})();

// ── Rastreamento de cliques nos links da nav ───────
document.querySelectorAll('nav a').forEach(function(link) {
  link.addEventListener('click', function() {
    if (typeof gtag === 'function') {
      gtag('event', 'nav_click', {
        event_category: 'Navegação',
        event_label: link.textContent.trim()
      });
    }
  });
});

// ── Formulário de contato ──────────────────────────
function handleFormSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const nome = form.nome.value.trim();
  const msgEl = document.getElementById('formMsg');

  // Rastreia envio de formulário no GA
  if (typeof gtag === 'function') {
    gtag('event', 'form_submit', {
      event_category: 'Contato',
      event_label: 'Formulário de contato'
    });
  }

  msgEl.textContent = 'Obrigado, ' + nome + '! Sua mensagem foi recebida.';
  form.reset();
}

// ── Rastreamento de rolagem (scroll depth) ─────────
(function trackScrollDepth() {
  const milestones = [25, 50, 75, 100];
  const reached = new Set();

  window.addEventListener('scroll', function() {
    const scrolled = Math.round(
      (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
    );

    milestones.forEach(function(pct) {
      if (scrolled >= pct && !reached.has(pct)) {
        reached.add(pct);
        if (typeof gtag === 'function') {
          gtag('event', 'scroll_depth', {
            event_category: 'Engajamento',
            event_label: pct + '%'
          });
        }
      }
    });
  }, { passive: true });
})();
