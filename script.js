/**
 * Estrutura de dados da galeria de resultados.
 * Categorias:
 * - 'pessoas': retratos completos destacando harmonia facial e sorriso.
 * - 'dentes': registros com foco aproximado nos dentes e acabamento estético.
 * Para adicionar novas imagens no futuro, inclua um novo objeto no array abaixo.
 */
const GALLERY_ITEMS = [
  {
    id: 'resultado-01',
    category: 'pessoas',
    categoryLabel: 'Harmonia Facial e Sorriso',
    src: 'https://i.imgur.com/WuVxyvn.png',
    alt: 'Transformação do sorriso e harmonia facial apresentada pela Dra. Diana Aarão',
  },
  {
    id: 'resultado-02',
    category: 'pessoas',
    categoryLabel: 'Harmonia Facial e Sorriso',
    src: 'https://i.imgur.com/lZWTgnj.png',
    alt: 'Antes e depois de planejamento estético com foco na harmonia facial e sorriso — Dra. Diana Aarão',
  },
  {
    id: 'resultado-03',
    category: 'pessoas',
    categoryLabel: 'Harmonia Facial e Sorriso',
    src: 'https://i.imgur.com/92pw1Go.png',
    alt: 'Resultado de planejamento estético do sorriso em retrato facial — Dra. Diana Aarão',
  },
  {
    id: 'resultado-04',
    category: 'dentes',
    categoryLabel: 'Detalhes dos Dentes',
    src: 'https://i.imgur.com/aM2ARaD.png',
    alt: 'Comparativo de detalhe dental e estética do sorriso — Dra. Diana Aarão',
  },
  {
    id: 'resultado-05',
    category: 'dentes',
    categoryLabel: 'Detalhes dos Dentes',
    src: 'https://i.imgur.com/f2TI4pD.png',
    alt: 'Registro aproximado dos dentes e acabamento em lentes em resina — Dra. Diana Aarão',
  },
  {
    id: 'resultado-06',
    category: 'dentes',
    categoryLabel: 'Detalhes dos Dentes',
    src: 'https://i.imgur.com/4mFsqw7.png',
    alt: 'Detalhe estético dos dentes e proporção do sorriso — Dra. Diana Aarão',
  },
];

const FULL_ADDRESS =
  'Av. Altamiro Avelino, 777, Castelo, Belo Horizonte/MG - CEP 31330-000';

/**
 * Configura canonical e og:url dinamicamente para SEO.
 */
function initSeoCanonical() {
  const currentUrl = window.location.origin + window.location.pathname;
  const canonical = document.getElementById('canonical-link');
  const ogUrl = document.getElementById('og-url-meta');

  if (canonical instanceof HTMLLinkElement) {
    canonical.href = currentUrl;
  }
  if (ogUrl instanceof HTMLMetaElement) {
    ogUrl.content = currentUrl;
  }
}

/**
 * Controla a navegação móvel recolhível dos tópicos do topo.
 */
function initMobileNavigation() {
  const toggleBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-menu');
  if (!toggleBtn || !mobileNav) return;

  const links = mobileNav.querySelectorAll('a');

  function setOpen(isOpen) {
    mobileNav.hidden = !isOpen;
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  }

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!isExpanded);
  });

  links.forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !mobileNav.hidden) {
      setOpen(false);
      toggleBtn.focus();
    }
  });
}

/**
 * Aplica fallback elegante caso alguma fotografia externa falhe ao carregar.
 */
function attachImageFallback(imgElement, fallbackLabel) {
  imgElement.addEventListener(
    'error',
    () => {
      const parent = imgElement.parentElement;
      if (!parent || parent.querySelector('.image-fallback')) return;

      imgElement.style.display = 'none';
      const fallback = document.createElement('div');
      fallback.className = 'image-fallback';
      fallback.textContent = fallbackLabel || 'Dra. Diana Aarão';
      parent.appendChild(fallback);
    },
    { once: true },
  );
}

/**
 * Inicializa fallback para imagens estáticas da página.
 */
function initStaticImageFallbacks() {
  const images = document.querySelectorAll('img[data-fallback-label]');
  images.forEach((img) => {
    attachImageFallback(img, img.getAttribute('data-fallback-label'));
  });
}

/**
 * Cria o elemento de cartão fotográfico limpo para a galeria.
 */
function createGalleryCard(item, globalIndex, onSelectImage) {
  const figure = document.createElement('figure');
  figure.className = 'gallery-card';

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'gallery-trigger';
  button.setAttribute(
    'aria-label',
    `Ampliar fotografia (${item.categoryLabel}) ${globalIndex + 1} de ${GALLERY_ITEMS.length}`,
  );
  button.addEventListener('click', () => onSelectImage(globalIndex, button));

  const img = document.createElement('img');
  img.src = item.src;
  img.alt = item.alt;
  img.loading = 'lazy';
  img.decoding = 'async';
  img.referrerPolicy = 'no-referrer';
  attachImageFallback(img, item.categoryLabel);

  const hint = document.createElement('span');
  hint.className = 'gallery-zoom-hint';
  hint.setAttribute('aria-hidden', 'true');
  hint.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">' +
    '<path stroke-linecap="round" stroke-linejoin="round" d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />' +
    '</svg>';

  button.appendChild(img);
  button.appendChild(hint);
  figure.appendChild(button);

  return figure;
}

/**
 * Renderiza os dois grupos visuais separados: pessoas e detalhes dos dentes.
 */
function renderGalleryGroups(onSelectImage) {
  const pessoasContainer = document.getElementById('gallery-pessoas');
  const dentesContainer = document.getElementById('gallery-dentes');

  if (!pessoasContainer || !dentesContainer) return;

  const pessoasFrag = document.createDocumentFragment();
  const dentesFrag = document.createDocumentFragment();

  GALLERY_ITEMS.forEach((item, index) => {
    const card = createGalleryCard(item, index, onSelectImage);
    if (item.category === 'pessoas') {
      pessoasFrag.appendChild(card);
    } else {
      dentesFrag.appendChild(card);
    }
  });

  pessoasContainer.appendChild(pessoasFrag);
  dentesContainer.appendChild(dentesFrag);
}

/**
 * Controlador do botão de copiar endereço completo.
 */
function initCopyAddress() {
  const copyBtn = document.getElementById('copy-address-btn');
  const labelEl = document.getElementById('copy-address-label');
  if (!copyBtn || !labelEl) return;

  let resetTimer = null;

  copyBtn.addEventListener('click', async () => {
    const defaultText = 'Copiar endereço completo';

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(FULL_ADDRESS);
      } else {
        const helper = document.createElement('textarea');
        helper.value = FULL_ADDRESS;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }

      labelEl.textContent = 'Endereço copiado';
    } catch {
      labelEl.textContent = 'Av. Altamiro Avelino, 777';
    }

    if (resetTimer) {
      window.clearTimeout(resetTimer);
    }
    resetTimer = window.setTimeout(() => {
      labelEl.textContent = defaultText;
    }, 2600);
  });
}

/**
 * Controlador completo do Lightbox (teclado, clique externo e swipe no celular).
 */
function initLightbox() {
  const modal = document.getElementById('lightbox');
  const modalImg = document.getElementById('lightbox-img');
  const counterEl = document.getElementById('lightbox-counter');
  const prevBtn = modal?.querySelector('[data-lightbox-prev]');
  const nextBtn = modal?.querySelector('[data-lightbox-next]');
  const closeTriggers = modal?.querySelectorAll('[data-lightbox-close]');

  if (!modal || !modalImg || !counterEl || !prevBtn || !nextBtn) {
    return { open: () => {} };
  }

  let currentIndex = 0;
  let lastFocusedTrigger = null;
  let touchStartX = 0;

  function renderCurrent() {
    const item = GALLERY_ITEMS[currentIndex];
    if (!item) return;

    modalImg.src = item.src;
    modalImg.alt = item.alt;
    counterEl.textContent = `${item.categoryLabel} · ${currentIndex + 1} / ${GALLERY_ITEMS.length}`;
  }

  function open(index, triggerEl) {
    currentIndex = index;
    lastFocusedTrigger = triggerEl || document.activeElement;
    renderCurrent();

    modal.hidden = false;
    document.body.style.overflow = 'hidden';

    const closeBtn = modal.querySelector('.lightbox-close');
    if (closeBtn instanceof HTMLElement) {
      closeBtn.focus();
    }
  }

  function close() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    modalImg.src = '';

    if (lastFocusedTrigger instanceof HTMLElement) {
      lastFocusedTrigger.focus();
    }
  }

  function showPrevious() {
    currentIndex = (currentIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    renderCurrent();
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % GALLERY_ITEMS.length;
    renderCurrent();
  }

  prevBtn.addEventListener('click', showPrevious);
  nextBtn.addEventListener('click', showNext);

  closeTriggers?.forEach((trigger) => {
    trigger.addEventListener('click', close);
  });

  modal.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (
      target.classList.contains('lightbox-container') ||
      target.classList.contains('lightbox-figure')
    ) {
      close();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (modal.hidden) return;

    if (event.key === 'Escape') {
      close();
    } else if (event.key === 'ArrowLeft') {
      showPrevious();
    } else if (event.key === 'ArrowRight') {
      showNext();
    }
  });

  modal.addEventListener(
    'touchstart',
    (event) => {
      touchStartX = event.changedTouches[0]?.clientX ?? 0;
    },
    { passive: true },
  );

  modal.addEventListener(
    'touchend',
    (event) => {
      const touchEndX = event.changedTouches[0]?.clientX ?? 0;
      const deltaX = touchEndX - touchStartX;

      if (Math.abs(deltaX) > 48) {
        if (deltaX > 0) {
          showPrevious();
        } else {
          showNext();
        }
      }
    },
    { passive: true },
  );

  return { open };
}

/**
 * Revelação suave ao rolar a página, respeitando prefers-reduced-motion.
 */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -32px 0px',
    },
  );

  elements.forEach((el) => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  initSeoCanonical();
  initMobileNavigation();
  initStaticImageFallbacks();
  initCopyAddress();

  const lightbox = initLightbox();
  renderGalleryGroups((index, triggerEl) => lightbox.open(index, triggerEl));
  initScrollReveal();
});
