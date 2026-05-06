/* ============================================================
   MAHA-SAINIK CANTEEN  —  Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── PRELOADER ── */
  window.addEventListener("load", function () {
    const loader = document.querySelector(".preloader");
    loader.classList.add("hide");

    setTimeout(() => {
      loader.style.display = "none";
    }, 400);
  });

  /* ── NAVBAR SCROLL ── */
  const navbar = document.querySelector('.navbar');
  const btt    = document.getElementById('btt');
  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);
    if (btt)    btt.classList.toggle('show', window.scrollY > 400);
  });

  /* ── BACK TO TOP ── */
  if (btt) btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ── HAMBURGER ── */
  const ham    = document.getElementById('ham');
  const mobileNav = document.getElementById('mobileNav');
  if (ham && mobileNav) {
    ham.addEventListener('click', () => {
      ham.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });
    document.addEventListener('click', e => {
      if (!ham.contains(e.target) && !mobileNav.contains(e.target)) {
        ham.classList.remove('open');
        mobileNav.classList.remove('open');
      }
    });
  }

  /* ── ACTIVE NAV LINK ── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href && href === currentPage) {
      a.closest('li')?.classList.add('active');
    }
  });

  /* ── HERO SLIDER ── */
  const slides   = document.querySelectorAll('.hero-slide');
  const dots     = document.querySelectorAll('.hero-dot');
  let   current  = 0;
  let   autoPlay;

  function goTo(n) {
    slides[current]?.classList.remove('active');
    dots[current]?.classList.remove('on');
    current = (n + slides.length) % slides.length;
    slides[current]?.classList.add('active');
    dots[current]?.classList.add('on');
  }
  function startAuto() { autoPlay = setInterval(() => goTo(current + 1), 5500); }
  function resetAuto()  { clearInterval(autoPlay); startAuto(); }

  if (slides.length) {
    startAuto();
    document.getElementById('hPrev')?.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
    document.getElementById('hNext')?.addEventListener('click', () => { goTo(current + 1); resetAuto(); });
    dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); resetAuto(); }));
  }

  /* ── COUNTER ANIMATION ── */
  function animateCount(el) {
    const target = +el.dataset.target;
    const suffix = el.dataset.suffix || '';
    let   cur    = 0;
    const step   = target / 65;
    const id = setInterval(() => {
      cur = Math.min(cur + step, target);
      el.textContent = Math.round(cur) + suffix;
      if (cur >= target) clearInterval(id);
    }, 20);
  }
  let counted = false;

  /* ── SCROLL REVEAL + COUNTER TRIGGER ── */
  const srEls = document.querySelectorAll('.sr');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('vis');
        if (!counted && e.target.closest('.stats-band')) {
          counted = true;
          document.querySelectorAll('[data-target]').forEach(animateCount);
        }
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  srEls.forEach(el => io.observe(el));

  /* ── TESTIMONIAL SLIDER ── */
  const tTrack = document.getElementById('testiTrack');
  const tDots  = document.querySelectorAll('.t-dot');
  let   tIdx   = 0;
  let   tAuto;

  function testiGo(n) {
    if (!tTrack) return;
    tIdx = (n + tDots.length) % tDots.length;
    tTrack.style.transform = `translateX(-${tIdx * 100}%)`;
    tDots.forEach((d, i) => d.classList.toggle('on', i === tIdx));
  }
  function testiStart() { tAuto = setInterval(() => testiGo(tIdx + 1), 6500); }
  function testiReset()  { clearInterval(tAuto); testiStart(); }

  if (tTrack) {
    testiStart();
    document.getElementById('tPrev')?.addEventListener('click', () => { testiGo(tIdx - 1); testiReset(); });
    document.getElementById('tNext')?.addEventListener('click', () => { testiGo(tIdx + 1); testiReset(); });
    tDots.forEach((d, i) => d.addEventListener('click', () => { testiGo(i); testiReset(); }));
  }

  /* ── VIDEO MODAL ── */
  const vModal  = document.getElementById('videoModal');
  const vFrame  = document.getElementById('videoFrame');
  const vClose  = document.getElementById('vmClose');
  const vTrigger = document.getElementById('playBtn');
  const VIDEO_URL = 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1';

  if (vTrigger) {
    vTrigger.addEventListener('click', () => {
      if (vFrame) vFrame.src = VIDEO_URL;
      vModal?.classList.add('open');
    });
  }
  function closeVid() {
    vModal?.classList.remove('open');
    if (vFrame) vFrame.src = '';
  }
  vClose?.addEventListener('click', closeVid);
  vModal?.addEventListener('click', e => { if (e.target === vModal) closeVid(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeVid(); });

  /* ── GALLERY LIGHTBOX ── */
  const lb      = document.getElementById('lightbox');
  const lbImg   = document.getElementById('lbImg');
  const lbClose = document.getElementById('lbClose');

  document.querySelectorAll('.g-item').forEach(item => {
    item.addEventListener('click', () => {
      const src = item.querySelector('img')?.src;
      if (src && lbImg && lb) {
        lbImg.src = src;
        lb.classList.add('open');
      }
    });
  });
  lbClose?.addEventListener('click', () => lb?.classList.remove('open'));
  lb?.addEventListener('click', e => { if (e.target === lb) lb.classList.remove('open'); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') lb?.classList.remove('open'); });

  /* ── FAQ ACCORDION ── */
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const isOpen = btn.classList.contains('open');
      document.querySelectorAll('.faq-q').forEach(b => {
        b.classList.remove('open');
        b.nextElementSibling?.classList.remove('open');
      });
      if (!isOpen) {
        btn.classList.add('open');
        btn.nextElementSibling?.classList.add('open');
      }
    });
  });

  /* ── CONTACT FORM ── */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = contactForm.querySelector('[type=submit]');
      btn.textContent = 'Sending...';
      setTimeout(() => {
        btn.textContent = 'Message Sent!';
        btn.style.background = '#286b30';
        btn.style.color = '#fff';
        btn.style.borderColor = '#286b30';
        setTimeout(() => {
          btn.textContent = 'Send Message';
          btn.style.background = '';
          btn.style.color = '';
          btn.style.borderColor = '';
          contactForm.reset();
        }, 3000);
      }, 1200);
    });
  }

});



(function () {

  /* ── Scroll Reveal (sr2 elements) ── */
  const sr2s = document.querySelectorAll('.sr2');
  const io2 = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('vis'); io2.unobserve(e.target); }
    });
  }, { threshold: 0.11 });
  sr2s.forEach(el => io2.observe(el));

  /* ── Network counter (map section) ── */
  let mapCounted = false;
  const mapObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting && !mapCounted) {
        mapCounted = true;
        document.querySelectorAll('[data-target2]').forEach(el => {
          const target = +el.dataset.target2;
          const sfx = el.dataset.sfx || '';
          let cur = 0;
          const step = target / 60;
          const id = setInterval(() => {
            cur = Math.min(cur + step, target);
            el.textContent = Math.round(cur) + sfx;
            if (cur >= target) clearInterval(id);
          }, 22);
        });
      }
    });
  }, { threshold: 0.2 });
  const mapSec = document.querySelector('.map-section');
  if (mapSec) mapObs.observe(mapSec);

  /* ── Bar chart animation ── */
  let barsDone = false;
  const barObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting && !barsDone) {
        barsDone = true;
        /* stagger each bar slightly */
        document.querySelectorAll('.cbar-fill').forEach((fill, i) => {
          const w = fill.dataset.w;
          setTimeout(() => {
            fill.style.width = w + '%';
          }, i * 90);
        });
      }
    });
  }, { threshold: 0.25 });
  const barSec = document.querySelector('#compareBars');
  if (barSec) barObs.observe(barSec);

  /* ── Map pin stagger entrance ── */
  document.querySelectorAll('.mpin').forEach((pin, i) => {
    pin.style.opacity = '0';
    pin.style.transform = 'translate(-50%, -80%)';
    setTimeout(() => {
      pin.style.transition = 'opacity .5s ease, transform .5s ease';
      pin.style.opacity = '1';
      pin.style.transform = 'translate(-50%, -100%)';
    }, 800 + i * 140);
  });

//for 3 cards section brand cust part
  (function(){
  const els = document.querySelectorAll('.eco-sr');
  const io  = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(e.isIntersecting){ e.target.classList.add('vis'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  els.forEach(el => io.observe(el));
})();

})();