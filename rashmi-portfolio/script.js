document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('open');
    });
    menu.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => menu.classList.remove('open'))
    );
  }

  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const original = btn.innerHTML;
      btn.innerHTML = 'Message Sent <i class="fas fa-check"></i>';
      form.reset();
      setTimeout(() => { btn.innerHTML = original; }, 2500);
    });
  }

  /* ===== CERTIFICATE CAROUSEL ===== */
  const certTrack = document.getElementById('certTrack');
  const certPrev = document.getElementById('certPrev');
  const certNext = document.getElementById('certNext');

  function certScrollAmount() {
    const card = certTrack.querySelector('.cert-card');
    return card ? card.offsetWidth + 20 : 300;
  }
  if (certTrack && certPrev && certNext) {
    certPrev.addEventListener('click', () => certTrack.scrollBy({ left: -certScrollAmount(), behavior: 'smooth' }));
    certNext.addEventListener('click', () => certTrack.scrollBy({ left: certScrollAmount(), behavior: 'smooth' }));
    certTrack.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); certTrack.scrollBy({ left: -certScrollAmount(), behavior: 'smooth' }); }
      if (e.key === 'ArrowRight') { e.preventDefault(); certTrack.scrollBy({ left: certScrollAmount(), behavior: 'smooth' }); }
    });
  }

  /* ===== DATA ===== */
  const certData = [
    { img: 'images/certs/cert1.png', title: 'User Interface Design — Figma Course', sub: 'Alison · 2025' },
    { img: 'images/certs/cert2.png', title: 'Front-End Web Development', sub: 'University of Moratuwa · 2025' },
    { img: 'images/certs/cert3.png', title: 'Web Design for Beginners', sub: 'University of Moratuwa · 2024' },
    { img: 'images/certs/cert4.jpeg', title: 'Diploma in HRM', sub: 'Thurunu Shaksthi Diploma in Human Resource Management · 2025' },
    { img: 'images/certs/cert5.png', title: 'Server-Side Web Programming', sub: 'University of Moratuwa · 2026' }
  ];

  // Project screenshots — point these at real files in images/<project-folder>/1.png, 2.png, 3.png
  const projectData = [
    {
      name: 'Bloom Garden',
      shots: ['images/bloom-garden/1.png', 'images/bloom-garden/2.png', 'images/bloom-garden/3.png']
    },
    {
      name: 'Green Haven',
      shots: ['images/green-haven/1.png', 'images/green-haven/2.png', 'images/green-haven/3.png']
    },
    {
      name: 'Coffee Shop Website',
      shots: ['images/coffee-shop/1.png', 'images/coffee-shop/2.png', 'images/coffee-shop/3.png']
    },
    {
      name: 'Personal Portfolio Website',
      shots: ['images/portfolio/1.png', 'images/portfolio/2.png', 'images/portfolio/3.png']
    }
  ];

  /* ===== LIGHTBOX ===== */
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxClose = document.getElementById('lightboxClose');

  let lbList = [];
  let lbIndex = 0;
  let lastFocused = null;

  function renderLightbox() {
    const item = lbList[lbIndex];

    function paint() {
      lightboxImage.src = item.img;
      lightboxImage.alt = item.title;
      lightboxTitle.textContent = item.title;
      lightboxCounter.textContent = lbList.length > 1 ? `${lbIndex + 1} / ${lbList.length}` : item.sub || '';
      const multi = lbList.length > 1;
      lightboxPrev.style.display = multi ? 'flex' : 'none';
      lightboxNext.style.display = multi ? 'flex' : 'none';
      lightboxImage.onload = () => {
        lightboxImage.classList.add('lb-show');
      };
      // in case the image is cached and 'load' won't fire again
      requestAnimationFrame(() => requestAnimationFrame(() => lightboxImage.classList.add('lb-show')));
    }

    lightboxImage.classList.remove('lb-show');
    setTimeout(paint, 180);
  }

  function openLightbox(list, startIndex, triggerEl) {
    lbList = list;
    lbIndex = startIndex;
    lastFocused = triggerEl || document.activeElement;
    renderLightbox();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  function lbNext() { lbIndex = (lbIndex + 1) % lbList.length; renderLightbox(); }
  function lbPrev() { lbIndex = (lbIndex - 1 + lbList.length) % lbList.length; renderLightbox(); }

  if (lightbox) {
    lightboxNext.addEventListener('click', lbNext);
    lightboxPrev.addEventListener('click', lbPrev);
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') lbNext();
      if (e.key === 'ArrowLeft') lbPrev();
    });
  }

  // Certificate view buttons
  document.querySelectorAll('.cert-view-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.cert, 10);
      openLightbox(certData, idx, btn);
    });
  });

  // Project screenshot buttons
  document.querySelectorAll('.thumb-view-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.project, 10);
      const project = projectData[idx];
      const list = project.shots.map((img, i) => ({
        img,
        title: project.name,
        sub: `Screenshot ${i + 1} of ${project.shots.length}`
      }));
      openLightbox(list, 0, btn);
    });
  });

  /* ===== HERO TYPED ROLE + NAME ANIMATION ===== */
  const typedEl = document.getElementById('typedRole');
  const typedNameEl = document.getElementById('typedName');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const namePhrase = 'Rashmi Navodya';

  function typeOnce(el, text, speed, onDone) {
    let i = 0;
    (function step() {
      i++;
      el.textContent = text.slice(0, i);
      if (i < text.length) { setTimeout(step, speed); }
      else if (onDone) { onDone(); }
    })();
  }

  if (typedNameEl && reduceMotion) {
    typedNameEl.textContent = namePhrase;
  }

  if (typedEl) {
    const phrase = 'Aspiring Software Engineer';
    if (reduceMotion) {
      typedEl.textContent = phrase;
    } else {
      let i = 0;
      let deleting = false;
      let firstPass = true;
      const typeSpeed = 75;
      const deleteSpeed = 40;
      const holdPause = 1800;
      const restartPause = 600;
      (function typeStep() {
        if (!deleting) {
          i++;
          typedEl.textContent = phrase.slice(0, i);
          if (i === phrase.length) {
            deleting = true;
            if (firstPass && typedNameEl) {
              firstPass = false;
              typeOnce(typedNameEl, namePhrase, 65, () => {
                const cursor = document.querySelector('.typed-cursor-name');
                if (cursor) cursor.style.animation = 'none, none';
              });
            }
            setTimeout(typeStep, holdPause);
            return;
          }
          setTimeout(typeStep, typeSpeed);
        } else {
          i--;
          typedEl.textContent = phrase.slice(0, i);
          if (i === 0) { deleting = false; setTimeout(typeStep, restartPause); return; }
          setTimeout(typeStep, deleteSpeed);
        }
      })();
    }
  }

  /* ===== NAV SCROLL-SPY (animated active underline) ===== */
  const navLinks = Array.from(document.querySelectorAll('.nav-menu a'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function setActiveLink(id) {
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
  }

  if (sections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((section) => spyObserver.observe(section));

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        setActiveLink(link.getAttribute('href').slice(1));
      });
    });
  }

  if (window.AOS) {
    AOS.init({
      duration: 900,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80,
    });
  }
});
