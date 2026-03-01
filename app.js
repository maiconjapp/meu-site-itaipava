/* ===================================================
   app.js – Marido de Aluguel Itaipava
   - Rastreamento de cliques no WhatsApp (gtag)
   - Contador de visitas (localStorage)
   - Formulário de contato
   =================================================== */

// ── Ano no rodapé ──────────────────────────────────
document.getElementById('year').textContent = new Date().getFullYear();

// ── Rastreia cliques no WhatsApp ───────────────────
function trackWhatsApp(origem) {
  if (typeof gtag === 'function') {
    gtag('event', 'whatsapp_click', {
      event_category: 'Contato',
      event_label: 'WhatsApp – ' + origem
    });
  }
}

// ── Contador de visitas (localStorage) ────────────
(function initVisitCounter() {
  const KEY = 'marido_itaipava_visits';
  let count = parseInt(localStorage.getItem(KEY) || '0', 10) + 1;
  localStorage.setItem(KEY, count);

  if (typeof gtag === 'function') {
    gtag('event', 'page_view_local', {
      event_category: 'Visitas',
      event_label: 'Contador local',
      value: count
    });
  }
})();

// ── Formulário de contato ──────────────────────────
function handleFormSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const nome = form.nome.value.trim();
  const servico = form.servico.value || 'não informado';
  const msgEl = document.getElementById('formMsg');

  if (typeof gtag === 'function') {
    gtag('event', 'form_submit', {
      event_category: 'Lead',
      event_label: 'Formulário – ' + servico
    });
  }

  msgEl.textContent = 'Obrigado, ' + nome + '! Em breve entro em contato pelo WhatsApp.';
  form.reset();
}

// ── Rastreamento de scroll depth ───────────────────
(function trackScrollDepth() {
  const milestones = [25, 50, 75, 100];
  const reached = new Set();

  window.addEventListener('scroll', function () {
    const total = document.body.scrollHeight - window.innerHeight;
    if (total <= 0) return;
    const pct = Math.round((window.scrollY / total) * 100);

    milestones.forEach(function (m) {
      if (pct >= m && !reached.has(m)) {
        reached.add(m);
        if (typeof gtag === 'function') {
          gtag('event', 'scroll_depth', {
            event_category: 'Engajamento',
            event_label: m + '%'
          });
        }
      }
    });
  }, { passive: true });
})();
