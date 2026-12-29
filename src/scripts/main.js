/* ==========================================================================
   Ali Kheiri — 447-C | Portfolio Entry Script
   Handles language toggle (EN / FA RTL) and future module bootstrap.
   ========================================================================== */

(() => {
  'use strict';

  const COPY = {
    en: {
      eyebrow: 'Repository Initialized · GitHub Pages Ready',
      title: 'Ali Kheiri — Portfolio',
      lead: 'Project structure, design tokens, media folders, RTL typography rules, and automated GitHub Pages deployment are in place and ready for the website build.',
      lblUrl: 'Target URL',
      lblStack: 'Architecture',
      lblDeploy: 'Deployment',
      btn: 'FA',
    },
    fa: {
      eyebrow: 'ساختار آماده · متصل به GitHub Pages',
      title: 'علی خیری — پورتفولیو',
      lead: 'ساختار پوشه‌ها، توکن‌های طراحی، مسیر مدیا، قوانین راست‌به‌چپ فارسی و ورکفلوی استقرار خودکار GitHub Pages آماده است تا وب‌سایت روی آن ساخته شود.',
      lblUrl: 'آدرس سایت',
      lblStack: 'معماری',
      lblDeploy: 'انتشار خودکار',
      btn: 'EN',
    },
  };

  let lang = 'en';

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang;
    const c = COPY[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (c[k]) el.textContent = c[k];
    });
    const btn = document.getElementById('langToggle');
    if (btn) btn.textContent = c.btn;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('langToggle');
    if (btn) {
      btn.addEventListener('click', () => applyLang(lang === 'en' ? 'fa' : 'en'));
    }
  });
})();
