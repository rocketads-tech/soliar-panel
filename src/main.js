import './style.css';
import Swiper from 'swiper';
import { Autoplay, Keyboard } from 'swiper/modules';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import 'swiper/css';

const currentEl = document.querySelector('[data-hero-current]');
const progressEl = document.querySelector('[data-hero-progress]');
const heroSection = document.querySelector('[data-hero-section]');

const formatIndex = (index) => String(index + 1).padStart(2, '0');

if (currentEl && progressEl) {
  const heroSwiper = new Swiper('[data-hero-swiper]', {
    modules: [Autoplay, Keyboard],
    loop: true,
    speed: 700,
    simulateTouch: true,
    grabCursor: true,
    keyboard: {
      enabled: true,
      onlyInViewport: true,
    },
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    on: {
      slideChange(swiper) {
        currentEl.textContent = formatIndex(swiper.realIndex);
      },
      autoplayTimeLeft(swiper, timeLeft, progress) {
        progressEl.style.transform = `scaleX(${1 - progress})`;
      },
    },
  });

  if (window.matchMedia('(hover: hover)').matches) {
    heroSection.addEventListener('mouseenter', () => heroSwiper.autoplay.stop());
    heroSection.addEventListener('mouseleave', () => heroSwiper.autoplay.start());
  }
} else {
  const heroSwiper = new Swiper('[data-hero-swiper]', {
    modules: [Autoplay, Keyboard],
    loop: true,
    speed: 700,
    simulateTouch: true,
    grabCursor: true,
    keyboard: {
      enabled: true,
      onlyInViewport: true,
    },
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
  });

  if (window.matchMedia('(hover: hover)').matches) {
    heroSection.addEventListener('mouseenter', () => heroSwiper.autoplay.stop());
    heroSection.addEventListener('mouseleave', () => heroSwiper.autoplay.start());
  }
}

const contactForm = document.querySelector('[data-contact-form]');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const button = contactForm.querySelector('button[type="submit"]');
    const required = [...contactForm.querySelectorAll('[required]')];
    const invalid = required.filter((field) => !field.value.trim());

    if (invalid.length) {
      if (invalid[0].hasAttribute('data-select-value')) {
        contactForm.querySelector('[data-select-trigger]')?.focus();
      } else {
        invalid[0].focus();
      }
      return;
    }

    const originalText = button.textContent;
    button.textContent = 'Заявка отправлена!';
    button.disabled = true;
    contactForm.reset();
    const customSelect = contactForm.querySelector('[data-custom-select]');
    if (customSelect) {
      customSelect.querySelector('[data-select-label]').textContent = customSelect.dataset.placeholder;
      customSelect.querySelectorAll('[role="option"]').forEach((el) => el.setAttribute('aria-selected', 'false'));
      customSelect.querySelector('[data-select-trigger]').removeAttribute('data-filled');
    }
    window.setTimeout(() => {
      button.textContent = originalText;
      button.disabled = !contactForm.querySelector('input[name="consent"]').checked;
    }, 3000);
  });
}

let smoother = null;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

  smoother = ScrollSmoother.create({
    wrapper: '#smooth-wrapper',
    content: '#smooth-content',
    smooth: 1.2,
    effects: true,
  });

  const heroParallax = gsap.timeline({
    scrollTrigger: {
      trigger: '[data-hero-section]',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });

  heroParallax
    .to('[data-hero-swiper]', { yPercent: 18, ease: 'none' }, 0)
    .to('[data-hero-content]', { yPercent: -14, autoAlpha: 0, ease: 'none' }, 0);

  gsap.utils.toArray('[data-animate]').forEach((el) => {
    const kind = el.dataset.animate || 'up';
    const isMobile = window.matchMedia('(max-width: 574px)').matches;
    const from = { opacity: 0 };
    if (kind === 'up') from.y = 80;
    if (kind === 'left' || kind === 'right') {
      if (isMobile) {
        from.y = 80;
      } else {
        from.x = kind === 'left' ? 96 : -96;
      }
    }
    if (kind === 'zoom') from.scale = 0.88;

    gsap.from(el, {
      ...from,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
    });
  });

  gsap.utils.toArray('[data-animate-group]').forEach((group) => {
    const stagger = parseFloat(group.dataset.animateStagger || '0.15');
    const isMobile = window.matchMedia('(max-width: 574px)').matches;
    const from = isMobile ? { y: 80 } : {};

    gsap.from(group.children, {
      ...from,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      stagger,
      scrollTrigger: {
        trigger: group,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
    });
  });
}

const burger = document.querySelector('[data-burger]');
const siteHeader = document.querySelector('[data-header]');
const menu = document.querySelector('#mobile-menu');
const backdrop = document.querySelector('[data-menu-backdrop]');
const iconOpen = burger.querySelector('[data-icon-open]');
const iconClose = burger.querySelector('[data-icon-close]');

let scrollLockCount = 0;

const scrollbarTargets = () => {
  const targets = [siteHeader, callbackModal, serviceModal, projectModal];
  targets.push(smoother ? document.querySelector('#smooth-wrapper') : document.documentElement);
  return targets.filter(Boolean);
};

const applyScrollbarLock = (lock) => {
  scrollLockCount = Math.max(0, scrollLockCount + (lock ? 1 : -1));
  const locked = scrollLockCount > 0;
  if (locked) {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const compensation = scrollbarWidth > 0 ? `${scrollbarWidth}px` : '';
    document.documentElement.classList.add('overflow-hidden');
    document.documentElement.style.setProperty('--scrollbar-width', `${Math.max(0, scrollbarWidth)}px`);
    scrollbarTargets().forEach((el) => {
      el.style.paddingRight = compensation;
    });
  } else {
    document.documentElement.classList.remove('overflow-hidden');
    document.documentElement.style.setProperty('--scrollbar-width', '0px');
    scrollbarTargets().forEach((el) => {
      el.style.paddingRight = '';
    });
  }
};

const setMenu = (open) => {
  const wasOpen = menu.hasAttribute('data-open');
  menu.toggleAttribute('data-open', open);
  backdrop.toggleAttribute('data-open', open);
  siteHeader.toggleAttribute('data-menu-open', open);
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  iconOpen.classList.toggle('hidden', open);
  iconClose.classList.toggle('hidden', !open);
  if (smoother) smoother.paused(open);
  if (wasOpen !== open) applyScrollbarLock(open);
};

burger.addEventListener('click', () => setMenu(!menu.hasAttribute('data-open')));

backdrop.addEventListener('click', () => setMenu(false));

menu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

const callbackModal = document.querySelector('[data-callback-modal]');
const callbackForm = document.querySelector('[data-callback-form]');
const callbackSuccess = document.querySelector('[data-callback-success]');
let lastFocused = null;

const openCallback = () => {
  lastFocused = document.activeElement;
  setMenu(false);
  callbackModal.toggleAttribute('data-open', true);
  callbackModal.setAttribute('aria-hidden', 'false');
  applyScrollbarLock(true);
  if (smoother) smoother.paused(true);
  window.setTimeout(() => callbackForm.querySelector('input')?.focus(), 320);
};

const closeCallback = () => {
  callbackModal.removeAttribute('data-open');
  callbackModal.setAttribute('aria-hidden', 'true');
  if (!menu.hasAttribute('data-open')) {
    applyScrollbarLock(false);
    if (smoother) smoother.paused(false);
  }
  if (lastFocused) lastFocused.focus();
};

document.querySelectorAll('[data-callback-open]').forEach((btn) => {
  btn.addEventListener('click', openCallback);
});

callbackModal.querySelector('[data-callback-close]').addEventListener('click', closeCallback);
callbackModal.querySelector('[data-callback-backdrop]').addEventListener('click', closeCallback);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (projectModal && projectModal.hasAttribute('data-open')) closeProjectModal();
    else if (serviceModal && serviceModal.hasAttribute('data-open')) closeService();
    else if (callbackModal.hasAttribute('data-open')) closeCallback();
  }
});

callbackForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const required = [...callbackForm.querySelectorAll('[required]')];
  const invalid = required.filter((field) => !field.value.trim());
  if (invalid.length) {
    invalid[0].focus();
    return;
  }
  callbackForm.reset();
  callbackForm.querySelectorAll('input, button').forEach((el) => (el.disabled = true));
  callbackSuccess.classList.remove('hidden');
  window.setTimeout(() => {
    callbackForm.querySelectorAll('input, button').forEach((el) => (el.disabled = false));
    callbackForm.querySelector('button[type="submit"]').disabled = !callbackForm.querySelector('input[name="consent"]').checked;
    callbackSuccess.classList.add('hidden');
    closeCallback();
  }, 3000);
});

const serviceModal = document.querySelector('[data-service-modal]');
let activeServiceView = null;
let activeServiceKey = null;
let lastServiceTrigger = null;

const openService = (key, trigger) => {
  const view = serviceModal.querySelector(`[data-service-view="${key}"]`);
  if (!view) return;
  activeServiceKey = key;
  lastServiceTrigger = trigger || null;
  lastFocused = document.activeElement;
  if (activeServiceView) {
    activeServiceView.setAttribute('data-hidden', '');
    activeServiceView.setAttribute('aria-hidden', 'true');
  }
  activeServiceView = view;
  view.removeAttribute('data-hidden');
  view.setAttribute('aria-hidden', 'false');
  setMenu(false);
  serviceModal.toggleAttribute('data-open', true);
  serviceModal.setAttribute('aria-hidden', 'false');
  applyScrollbarLock(true);
  if (smoother) smoother.paused(true);
  const panel = serviceModal.querySelector('[data-service-panel]');
  if (panel) panel.scrollTop = 0;
  window.setTimeout(() => serviceModal.querySelector('[data-service-close]')?.focus(), 320);
};

const closeService = () => {
  serviceModal.removeAttribute('data-open');
  serviceModal.setAttribute('aria-hidden', 'true');
  if (!menu.hasAttribute('data-open')) {
    applyScrollbarLock(false);
    if (smoother) smoother.paused(false);
  }
  if (lastServiceTrigger) lastServiceTrigger.focus();
  else if (lastFocused) lastFocused.focus();
};

document.querySelectorAll('[data-service-open]').forEach((btn) => {
  btn.addEventListener('click', () => openService(btn.getAttribute('data-service-open'), btn));
});

serviceModal.querySelector('[data-service-close]').addEventListener('click', closeService);
serviceModal.querySelector('[data-service-backdrop]').addEventListener('click', closeService);

const projectModal = document.querySelector('[data-project-modal]');
const projectForm = document.querySelector('[data-project-form]');
const projectSuccess = document.querySelector('[data-project-success]');
const serviceTitleByKey = {
  sales: 'Продажа оборудования',
  design: 'Проектирование',
  install: 'Установка и монтаж',
  autonomous: 'Автономное электроснабжение',
};

const openProjectModal = (serviceKey, variantName) => {
  activeServiceKey = serviceKey || activeServiceKey;
  const requestTypeInput = projectForm.querySelector('[data-request-type]');
  const variantHint = projectModal.querySelector('[data-variant-hint]');
  const type = variantName
    ? `Заявка на ${variantName}`
    : activeServiceKey
      ? `Заявка на ${serviceTitleByKey[activeServiceKey] || activeServiceKey}`
      : 'Заявка на подбор решения';
  if (requestTypeInput) requestTypeInput.value = type;
  if (variantHint) {
    variantHint.textContent = type;
    variantHint.removeAttribute('data-hidden');
  }
  lastFocused = document.activeElement;
  setMenu(false);
  projectModal.toggleAttribute('data-open', true);
  projectModal.setAttribute('aria-hidden', 'false');
  applyScrollbarLock(true);
  if (smoother) smoother.paused(true);
  window.setTimeout(() => projectForm.querySelector('input[type="text"]')?.focus(), 320);
};

const closeProjectModal = () => {
  projectModal.removeAttribute('data-open');
  projectModal.setAttribute('aria-hidden', 'true');
  if (!menu.hasAttribute('data-open')) {
    applyScrollbarLock(false);
    if (smoother) smoother.paused(false);
  }
  if (lastFocused) lastFocused.focus();
};

serviceModal.querySelectorAll('[data-service-cta]').forEach((cta) => {
  cta.addEventListener('click', () => {
    closeService();
    window.setTimeout(() => openProjectModal(activeServiceKey), 150);
  });
});

projectModal.querySelector('[data-project-close]').addEventListener('click', closeProjectModal);
projectModal.querySelector('[data-project-backdrop]').addEventListener('click', closeProjectModal);

document.querySelectorAll('[data-project-open]').forEach((btn) => {
  btn.addEventListener('click', () => openProjectModal(null, btn.getAttribute('data-project-open')));
});

projectForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const required = [...projectForm.querySelectorAll('[required]')];
  const invalid = required.filter((field) => {
    if (field.type === 'checkbox') return !field.checked;
    return !field.value.trim();
  });
  if (invalid.length) {
    invalid[0].focus();
    return;
  }
  projectForm.reset();
  projectForm.querySelectorAll('input, textarea, button').forEach((el) => (el.disabled = true));
  projectSuccess.classList.remove('hidden');
  window.setTimeout(() => {
    projectForm.querySelectorAll('input, textarea, button').forEach((el) => (el.disabled = false));
    projectForm.querySelector('button[type="submit"]').disabled = !projectForm.querySelector('input[name="consent"]').checked;
    const variantHint = projectModal.querySelector('[data-variant-hint]');
    if (variantHint) variantHint.setAttribute('data-hidden', '');
    projectSuccess.classList.add('hidden');
    closeProjectModal();
  }, 3000);
});

let lastKnownScrollY = window.scrollY;

document.querySelectorAll('form').forEach((form) => {
  const consent = form.querySelector('input[type="checkbox"][name="consent"]');
  const submit = form.querySelector('button[type="submit"]');
  if (!consent || !submit) return;

  const syncSubmitState = () => {
    submit.disabled = !consent.checked;
  };
  syncSubmitState();
  consent.addEventListener('change', syncSubmitState);
});

document.querySelectorAll('[data-custom-select]').forEach((select) => {
  const trigger = select.querySelector('[data-select-trigger]');
  const panel = select.querySelector('[data-select-panel]');
  const label = select.querySelector('[data-select-label]');
  const hidden = select.querySelector('[data-select-value]');
  const placeholder = label.textContent;

  const setOpen = (open) => {
    panel.toggleAttribute('data-open', open);
    trigger.setAttribute('aria-expanded', String(open));
    trigger.toggleAttribute('data-open', open);
  };

  trigger.addEventListener('click', () => setOpen(!panel.hasAttribute('data-open')));

  panel.querySelectorAll('[role="option"]').forEach((option) => {
    option.addEventListener('click', () => {
      panel.querySelectorAll('[role="option"]').forEach((el) => el.setAttribute('aria-selected', 'false'));
      option.setAttribute('aria-selected', 'true');
      label.textContent = option.textContent;
      hidden.value = option.getAttribute('data-select-option');
      trigger.setAttribute('data-filled', '');
      setOpen(false);
      trigger.focus();
    });
  });

  document.addEventListener('click', (event) => {
    if (!select.contains(event.target)) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && panel.hasAttribute('data-open')) {
      setOpen(false);
      trigger.focus();
    }
  });

  select.addEventListener('keydown', (event) => {
    if (event.key === 'Tab' && panel.hasAttribute('data-open')) {
      const options = [...panel.querySelectorAll('[role="option"]')];
      const active = options.indexOf(document.activeElement);
      if (event.shiftKey && active <= 0) {
        event.preventDefault();
        options[options.length - 1].focus();
      } else if (!event.shiftKey && active === options.length - 1) {
        event.preventDefault();
        options[0].focus();
      }
    }
  });

  select.dataset.placeholder = placeholder;
});

const onHeaderScroll = () => {
  const y = window.scrollY;
  if (y > 40) {
    siteHeader.setAttribute('data-scrolled', '');
  } else {
    siteHeader.removeAttribute('data-scrolled');
  }
  const delta = y - lastKnownScrollY;
  if (Math.abs(delta) < 4) return;
  if (delta > 0 && y > 240) {
    siteHeader.setAttribute('data-hidden', '');
    if (menu.hasAttribute('data-open')) setMenu(false);
  } else {
    siteHeader.removeAttribute('data-hidden');
  }
  lastKnownScrollY = y;
};

window.addEventListener('scroll', onHeaderScroll, { passive: true });

const cookieBanner = document.querySelector('[data-cookie-banner]');
const COOKIE_KEY = 'cookie-consent';

if (cookieBanner && window.localStorage.getItem(COOKIE_KEY) !== 'accepted') {
  window.setTimeout(() => cookieBanner.setAttribute('data-shown', ''), 800);
}

cookieBanner?.querySelector('[data-cookie-accept]')?.addEventListener('click', () => {
  window.localStorage.setItem(COOKIE_KEY, 'accepted');
  cookieBanner.removeAttribute('data-shown');
});

const navLinks = [...document.querySelectorAll('[data-nav-link]')];
const spyTargets = [
  ...new Map(
    navLinks.map((link) => [
      link.getAttribute('href'),
      document.querySelector(link.getAttribute('href')),
    ]),
  ).entries(),
]
  .filter(([, section]) => section)
  .map(([href, section]) => ({ href, section }))
  .sort(
    (a, b) =>
      a.section.getBoundingClientRect().top - b.section.getBoundingClientRect().top,
  );

const setActiveNavLink = () => {
  let current = spyTargets[0];
  spyTargets.forEach((entry) => {
    if (entry.section.getBoundingClientRect().top <= 140) current = entry;
  });
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  if (window.scrollY >= maxScroll - 40 && spyTargets.length) {
    current = spyTargets[spyTargets.length - 1];
  }
  navLinks.forEach((link) => {
    const isActive = current && link.getAttribute('href') === current.href;
    link.toggleAttribute('data-active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'true');
    } else {
      link.removeAttribute('aria-current');
    }
  });
};

setActiveNavLink();
window.addEventListener('scroll', setActiveNavLink, { passive: true });

document.addEventListener('click', (event) => {
  const anchor = event.target.closest('a[href^="#"]');
  if (!anchor) return;
  const href = anchor.getAttribute('href');
  if (href === '#') return;
  const target = document.querySelector(href);
  if (!target) return;
  event.preventDefault();
  if (target === siteHeader) {
    if (smoother) {
      smoother.scrollTo(0, true);
    } else {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
    return;
  }
  if (smoother) {
    smoother.scrollTo(target, true, 'top 90px');
  } else {
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }
});
