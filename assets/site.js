/* RootShellDev – Sprache (DE/EN) und Tipp-Effekt im Kopfbereich */
(() => {
  const EN = {
    skip: 'Skip to projects', 'nav.projects': 'Projects', 'nav.about': 'Principles', 'nav.contact': 'Contact',
    'hero.lead': 'Fast, lightweight desktop apps for Windows. No tracking, no bloat – built with Rust and Tauri.',
    'hero.cta': 'See projects', 'p.title': 'Projects', 'tag.live': 'Available', 'tag.soon': 'In development',
    'dk.sub': 'BitTorrent client for Windows',
    'dk.text': 'Fast, good-looking and ad-free: Rust engine, built-in player for almost every format, control from your phone, VPN protection, scheduler and your own tracker.',
    'chip.de-en': 'German & English', 'chip.free': 'Free', 'chip.10': '10 languages', 'dk.site': 'Visit website', 'dk.dl': 'Download',
    'ss.sub': 'Clean up Windows – safely and clearly', 'hs.sub': 'Post-quantum encryption for files, folders and drives', 'hs.text': 'Encrypts files, folders and images with Argon2id, XChaCha20 and ML-KEM-1024 – plus vaults as drives with hidden volumes and signed updates.', 'ss.r1': 'Privacy', 'ss.r2': 'Peace', 'ss.r3': 'Speed', 'ss.r4': 'Control',
    'ss.text': 'Removes bloatware, ads and data collection from Windows. Organised by goals such as privacy, peace, speed and control – with a clear explanation for every change.',
    'w11.sub': 'Lean Windows 11 Pro for developers',
    'w11.text': 'Turns the official Windows 11 ISO into your own install media: Pro only, no bloatware, software selection during setup and a custom icon design for every app.',
    'w11.c1': '56 apps', 'w11.c2': '80 icons',
    'f1': 'Projects', 'f2': '& Tauri at the core', 'f3': 'tracking, ads, accounts', 'f4': 'Bilingual',
    'p.lead': 'Free and without data collection – every project with its own page and download on GitHub.',
    'dk.kind': 'Desktop app', 'w11.kind': 'Windows build kit',
    'dk.text2': 'Rust engine, built-in player, control from your phone and VPN protection – fast and ad-free.',
    'w11.text2': 'Your own ISO from the Microsoft original: Pro only, no bloatware, software selection during setup and a custom icon design.',
    'ss.text2': 'Removes bloatware, ads and data collection – organised by goals, with an explanation for every change.',
    'ss.follow': 'Follow on GitHub',
    'ss.text3': 'Removes bloatware, ads and data collection – with Guardian, probation and one-click undo.', 'pr.title': 'How I build software',
    'pr.1t': 'Fast & lightweight', 'pr.1d': 'Rust at the core, small programs, quick start-up. Nothing that slows your PC down for no reason.',
    'pr.2t': 'No tracking', 'pr.2d': 'No telemetry, no ads, no accounts. What happens on your PC stays on your PC.',
    'pr.3t': 'Secure from the start', 'pr.3d': 'Security is planned and checked: dependencies scanned for known issues, automated tests, attack tests.',
    'pr.4t': 'Clearly designed', 'pr.4d': 'Software may look good. Clear interfaces, plain language – in German and English.',
    'c.title': 'Contact', 'c.lead': 'Questions, bugs, ideas or a press enquiry? Just write to me.', 'f.imp': 'Legal notice', 'f.priv': 'Privacy',
  };
  const DE = {};
  document.querySelectorAll('[data-i18n]').forEach((el) => { DE[el.dataset.i18n] = el.textContent; });

  const CMD = { de: './projects --list', en: './projects --list' };
  let typer = 0;
  const type = (text) => {
    const el = document.getElementById('typed'); if (!el) return;
    clearInterval(typer);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = text; return; }
    let i = 0; el.textContent = '';
    typer = setInterval(() => { el.textContent = text.slice(0, ++i); if (i >= text.length) clearInterval(typer); }, 70);
  };

  const setLang = (lang) => {
    const dict = lang === 'en' ? EN : DE;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => { const v = dict[el.dataset.i18n]; if (v) el.textContent = v; });
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    document.querySelectorAll('[data-shot]').forEach((img) => { img.src = `assets/shots/${img.dataset.shot}-${lang}.webp`; });
    try { localStorage.setItem('rsd.lang', lang); } catch { /* egal */ }
    type(CMD[lang]);
  };
  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  let start = 'de';
  try { start = localStorage.getItem('rsd.lang') || (navigator.language || 'de').slice(0, 2); } catch { /* egal */ }
  setLang(start === 'en' ? 'en' : 'de');
})();
