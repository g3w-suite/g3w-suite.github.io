'use strict';

(async () => {
const appScript = document.currentScript;
if (document.body.classList.contains('page-404')) {
  const alternates = [...document.querySelectorAll('link[rel="alternate"][hreflang]')];
  const english = alternates.find(link => link.hreflang === 'en');
  const root = new URL(english.href).pathname.slice(0, -'en/404/'.length);
  const pathname = location.pathname.slice(root.length);
  const language = pathname.split('/')[0];
  const target = alternates.find(link => link.hreflang === language);
  if (!target) {
    const preferred = (navigator.languages?.length ? navigator.languages : [navigator.language])
      .map(tag => tag?.toLowerCase().split('-')[0]);
    const selected = preferred.map(lang => alternates.find(link => link.hreflang === lang)).find(Boolean) || english;
    location.replace(`${root}${selected.hreflang}/${pathname}${location.search}${location.hash}`);
    return;
  }
  if (language !== document.documentElement.lang) {
    const response = await fetch(target.href);
    if (!response.ok) throw new Error(`Not-found translation request failed: ${response.status}`);
    const localized = new DOMParser().parseFromString(await response.text(), 'text/html');
    document.documentElement.lang = localized.documentElement.lang;
    document.documentElement.replaceChildren(...localized.documentElement.childNodes);
  }
}

// ── Menu hamburger mobile ───────────────────────────────────────────────────
const toggleBtn = document.querySelector('.menu-toggle-btn');
const nav       = document.querySelector('.main-nav');

if (toggleBtn && nav) {
  toggleBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(open));
    if (!open) {
      document.querySelectorAll('.nav-item--has-dropdown.is-open')
        .forEach(el => {
          el.classList.remove('is-open');
          const btn = el.querySelector('.drop-trigger');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });
    }
  });

  nav.querySelectorAll('a').forEach(link =>
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    })
  );
}

// ── Dropdown accessibile (click + tastiera) ─────────────────────────────────
document.querySelectorAll('.drop-trigger').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const item = btn.closest('.nav-item--has-dropdown');
    const open = item.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(open));
    document.querySelectorAll('.nav-item--has-dropdown.is-open')
      .forEach(other => {
        if (other !== item) {
          other.classList.remove('is-open');
          const ob = other.querySelector('.drop-trigger');
          if (ob) ob.setAttribute('aria-expanded', 'false');
        }
      });
  });
});

document.addEventListener('click', () => {
  document.querySelectorAll('.nav-item--has-dropdown.is-open')
    .forEach(el => {
      el.classList.remove('is-open');
      const btn = el.querySelector('.drop-trigger');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
});

const languageDialog = document.querySelector('#language-dialog');
const languageButton = document.querySelector('[aria-controls="language-dialog"]');
if (languageButton && languageDialog) {
  languageButton.addEventListener('click', () => {
    languageDialog.showModal();
    languageDialog.querySelector('input:checked').focus();
    languageButton.setAttribute('aria-expanded', 'true');
  });
  languageDialog.addEventListener('change', event => {
    if (event.target.name === 'language') {
      const target = document.querySelector(`link[rel="alternate"][hreflang="${event.target.value}"]`);
      location.assign(target.href + location.search + location.hash);
    }
  });
  languageDialog.addEventListener('click', event => {
    if (event.target === languageDialog) languageDialog.close();
  });
  languageDialog.addEventListener('close', () => languageButton.setAttribute('aria-expanded', 'false'));
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (languageDialog?.open) {
      e.preventDefault();
      languageDialog.close();
      return;
    }
    document.querySelectorAll('.nav-item--has-dropdown.is-open')
      .forEach(el => {
        el.classList.remove('is-open');
        const btn = el.querySelector('.drop-trigger');
        if (btn) { btn.setAttribute('aria-expanded', 'false'); btn.focus(); }
      });
    if (nav && nav.classList.contains('is-open')) {
      nav.classList.remove('is-open');
      if (toggleBtn) { toggleBtn.setAttribute('aria-expanded', 'false'); toggleBtn.focus(); }
    }
  }
});

function loadYoutubeVideo(container) {
  const iframe = container.querySelector('iframe[data-youtube-src]');
  iframe.src = iframe.dataset.youtubeSrc;
  container.classList.add('is-loaded');
  container.querySelector('.youtube-consent__dialog').remove();
}

const youtubeVideos = document.querySelectorAll('.youtube-consent');
if (youtubeVideos.length) {
  if (localStorage.getItem('youtube-cookie-consent') === 'accepted') {
    youtubeVideos.forEach(loadYoutubeVideo);
  } else {
    document.querySelectorAll('[data-youtube-consent]').forEach(button => {
      button.addEventListener('click', () => {
        if (button.dataset.youtubeConsent === 'remember') {
          localStorage.setItem('youtube-cookie-consent', 'accepted');
          youtubeVideos.forEach(loadYoutubeVideo);
        } else {
          loadYoutubeVideo(button.closest('.youtube-consent'));
        }
      });
    });
  }
}

// ── Filtro demo cards (sostituisce Isotope) ─────────────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
const demoCards  = document.querySelectorAll('.demo-card[data-category]');

if (filterBtns.length && demoCards.length) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      demoCards.forEach(card => {
        const match = filter === '*' || card.dataset.category === filter;
        card.hidden = !match;
      });
    });
  });
}

// ── Ordine casuale persone (evita il position bias) ───────────────────────
if (document.body.classList.contains('page-about')) {
  document.querySelectorAll('h3').forEach(heading => {
    if (!['governing-board', 'contributors'].includes(heading.id)) return;
    const list = heading.nextElementSibling;
    if (!list?.matches('ul')) return;
    const items = [...list.children];
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    list.append(...items);
  });
}

// ── Ricerca documentazione ──────────────────────────────────────────────────
const docsSearch = document.querySelector('.docs-search');

if (docsSearch) {
  const searchInput = docsSearch.querySelector('input[type="search"]');
  const searchResults = document.querySelector('#docs-search-results');
  let searchIndex;

  const normalize = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const clearResults = () => {
    searchResults.hidden = true;
    searchResults.replaceChildren();
  };

  docsSearch.addEventListener('submit', event => event.preventDefault());
  searchInput.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      searchInput.value = '';
      clearResults();
    }
  });
  searchInput.addEventListener('input', async () => {
    const query = normalize(searchInput.value.trim());
    if (!query) {
      clearResults();
      return;
    }

    searchResults.hidden = false;
    searchResults.textContent = docsSearch.dataset.searching;
    try {
      if (!searchIndex) {
        const response = await fetch(docsSearch.dataset.indexUrl);
        if (!response.ok) throw new Error(`Search index request failed: ${response.status}`);
        searchIndex = await response.json();
      }
      if (query !== normalize(searchInput.value.trim())) return;

      const terms = query.split(/\s+/);
      const matches = searchIndex.map(page => {
        const title = normalize(page.title);
        const text = normalize(page.text);
        if (!terms.every(term => title.includes(term) || text.includes(term))) return null;
        const score = terms.reduce((total, term) => total + (title.includes(term) ? 2 : 0), 0);
        return { page, text, score };
      }).filter(Boolean).sort((a, b) => b.score - a.score);

      if (!matches.length) {
        searchResults.textContent = docsSearch.dataset.empty;
        return;
      }

      const list = document.createElement('ul');
      matches.slice(0, 8).forEach(({ page, text }) => {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = page.url;
        link.textContent = page.title;
        const excerpt = document.createElement('p');
        const position = terms.map(term => text.indexOf(term)).filter(index => index >= 0).sort((a, b) => a - b)[0] || 0;
        const start = Math.max(0, position - 50);
        excerpt.textContent = `${start ? '...' : ''}${page.text.slice(start, start + 140)}${start + 140 < page.text.length ? '...' : ''}`;
        item.append(link, excerpt);
        list.append(item);
      });

      const summary = document.createElement('span');
      summary.className = 'sr-only';
      summary.textContent = `${docsSearch.dataset.results}: ${matches.length}`;
      searchResults.replaceChildren(summary, list);
    } catch (error) {
      searchIndex = null;
      console.error('Documentation search failed:', error);
      searchResults.textContent = docsSearch.dataset.error;
    }
  });
}

const codeBlocks = document.querySelectorAll('pre > code');
if (codeBlocks.length) {
  const assets = new URL('highlight/', appScript.src);
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = new URL('github.min.css', assets).href;
  const script = document.createElement('script');
  script.src = new URL('highlight.min.js', assets).href;
  for (const asset of [style, script]) {
    asset.addEventListener('error', () => {
      console.error(`Syntax highlighting asset failed to load: ${asset.href || asset.src}`);
    }, { once: true });
  }
  script.addEventListener('load', () => {
    codeBlocks.forEach(code => {
      const language = /\blanguage-([\w-]+)/.exec(code.className)?.[1];
      if (language && window.hljs.getLanguage(language)) window.hljs.highlightElement(code);
      else code.classList.add('hljs');
    });
  }, { once: true });
  document.head.append(style, script);
}

const mermaidFigures = document.querySelectorAll('.mermaid-diagram');
const mermaidDiagrams = document.querySelectorAll('.mermaid-diagram .mermaid');
if (mermaidDiagrams.length) {
  const setDiagramState = state => {
    mermaidFigures.forEach(figure => {
      figure.classList.add(state);
      figure.setAttribute('aria-busy', 'false');
      if (state === 'is-error') {
        figure.dataset.errorMessage = document.documentElement.lang === 'it'
          ? 'Diagramma non disponibile'
          : 'Diagram unavailable';
      }
    });
  };
  if (!appScript || !appScript.src) {
    setDiagramState('is-error');
    throw new Error('Cannot resolve the Mermaid runtime relative to app.js');
  }

  const script = document.createElement('script');
  script.src = new URL('mermaid.min.js', appScript.src).href;
  script.addEventListener('load', () => {
    Promise.resolve().then(() => {
      window.mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'strict',
        theme: 'base',
        themeVariables: {
          fontFamily: 'Arial',
          fontSize: '18px',
          primaryColor: '#fff7ed',
          primaryBorderColor: '#e87722',
          primaryTextColor: '#2b2b2b',
          lineColor: '#777777',
        },
        flowchart: { useMaxWidth: false },
      });
      return window.mermaid.run({ nodes: mermaidDiagrams });
    }).then(() => {
      setDiagramState('is-rendered');
    }).catch(error => {
      setDiagramState('is-error');
      console.error('Mermaid rendering failed:', error);
    });
  }, { once: true });
  script.addEventListener('error', () => {
    setDiagramState('is-error');
    console.error(`Mermaid runtime failed to load: ${script.src}`);
  }, { once: true });
  document.head.append(script);
}
})();
