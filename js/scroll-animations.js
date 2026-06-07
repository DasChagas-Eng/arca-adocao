/**
 * scroll-animations.js — Animações de entrada ao rolar (vanilla, sem dependências)
 * - Revela elementos [data-reveal] via IntersectionObserver
 * - Anima contadores numéricos [data-count] quando entram na tela
 * - Respeita prefers-reduced-motion
 */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── Contador animado ─────────────────────────────────── */
  function formatNum(n) {
    // Formatação PT-BR: ponto como separador de milhar (ex.: 3.466)
    return n.toLocaleString("pt-BR");
  }

  function animateCount(el) {
    const target = parseFloat(el.dataset.count) || 0;
    const suffix = el.dataset.suffix || "";
    const duration = 1400;

    if (reduceMotion) {
      el.textContent = formatNum(target) + suffix;
      return;
    }

    // Cancela uma animação anterior ainda em andamento (re-trigger ao rolar)
    if (el._countRaf) cancelAnimationFrame(el._countRaf);

    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(target * eased);
      el.textContent = formatNum(value) + suffix;
      if (progress < 1) {
        el._countRaf = requestAnimationFrame(tick);
      } else {
        el.textContent = formatNum(target) + suffix;
        el._countRaf = null;
      }
    }
    el._countRaf = requestAnimationFrame(tick);
  }

  /* ── Reveal + disparo de contadores ───────────────────── */
  function init() {
    const revealEls = document.querySelectorAll("[data-reveal]");
    const countEls = document.querySelectorAll("[data-count]");

    // Sem suporte a IntersectionObserver: mostra tudo
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      countEls.forEach((el) => animateCount(el));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    // Contadores: re-animam TODA vez que a seção entra na tela.
    // Ao sair, zera o valor para que a próxima entrada dispare a contagem de novo.
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (entry.isIntersecting) {
            if (!el._counting) {
              el._counting = true;
              animateCount(el);
            }
          } else {
            // Saiu da tela: reseta para 0 e libera para re-disparar
            el._counting = false;
            if (el._countRaf) {
              cancelAnimationFrame(el._countRaf);
              el._countRaf = null;
            }
            if (!reduceMotion) {
              el.textContent = "0" + (el.dataset.suffix || "");
            }
          }
        });
      },
      { threshold: 0.5 }
    );
    countEls.forEach((el) => countObserver.observe(el));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
