/* ============================================================
   DEEPIKADEVI M — Portfolio JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── Custom Cursor ─────────────────────────────────── */
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');

  if (cursor && follower) {
    let mouseX = 0, mouseY = 0;
    let followX = 0, followY = 0;

    document.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top  = mouseY + 'px';
    });

    const animateCursor = () => {
      followX += (mouseX - followX) * 0.12;
      followY += (mouseY - followY) * 0.12;
      follower.style.left = followX + 'px';
      follower.style.top  = followY + 'px';
      requestAnimationFrame(animateCursor);
    };
    animateCursor();
  }

  /* ─── Navbar scroll effect ──────────────────────────── */
  const navbar = document.getElementById('navbar');
  const backTop = document.getElementById('backTop');

  const onScroll = () => {
    const scrollY = window.scrollY;

    // Navbar
    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Back to top
    if (scrollY > 500) {
      backTop.classList.add('visible');
    } else {
      backTop.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Run on load

  /* ─── Back to Top ───────────────────────────────────── */
  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ─── Hamburger / Mobile Menu ───────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ─── Active nav link on scroll ────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinksAll = document.querySelectorAll('.nav-links a');

  const highlightNav = () => {
    const scrollMid = window.scrollY + window.innerHeight / 2;
    sections.forEach(section => {
      const top    = section.offsetTop;
      const bottom = top + section.offsetHeight;
      if (scrollMid >= top && scrollMid < bottom) {
        navLinksAll.forEach(a => a.classList.remove('active'));
        const link = document.querySelector(`.nav-links a[href="#${section.id}"]`);
        if (link) link.classList.add('active');
      }
    });
  };
  window.addEventListener('scroll', highlightNav, { passive: true });

  /* ─── Scroll Reveal ─────────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          // Don't unobserve for skill bars — handled separately
          if (!entry.target.classList.contains('skill-card')) {
            revealObserver.unobserve(entry.target);
          }
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );

  revealEls.forEach(el => revealObserver.observe(el));

  /* ─── Animated Skill Bars ───────────────────────────── */
  const skillFills = document.querySelectorAll('.skill-fill');

  const skillObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fill = entry.target;
          const width = fill.getAttribute('data-width');
          // Small delay for staggered effect
          setTimeout(() => {
            fill.style.width = width + '%';
          }, 200);
          skillObserver.unobserve(fill);
        }
      });
    },
    { threshold: 0.4 }
  );

  skillFills.forEach(fill => skillObserver.observe(fill));

  /* ─── Counter Animation ─────────────────────────────── */
  const statNums = document.querySelectorAll('.stat-num');

  const countUp = (el) => {
    const target = parseInt(el.textContent.replace(/\D/g, ''));
    const suffix = el.textContent.replace(/[0-9]/g, '');
    let current = 0;
    const step = Math.ceil(target / 40);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current + suffix;
      if (current >= target) clearInterval(timer);
    }, 30);
  };

  const counterObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          countUp(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNums.forEach(el => counterObserver.observe(el));

  /* ─── Hero heading stagger on load ─────────────────── */
  const heroRevealEls = document.querySelectorAll('.hero .reveal-up');
  heroRevealEls.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('revealed');
    }, 200 + i * 150);
  });

  /* ─── Contact Form ──────────────────────────────────── */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"] span');
      btn.textContent = 'Message Sent ✓';
      contactForm.reset();
      setTimeout(() => {
        btn.textContent = 'Send Message';
      }, 3000);
    });
  }

  /* ─── Smooth scroll for anchor links ───────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ─── Parallax subtle on hero bg text ──────────────── */
  const heroBgText = document.querySelector('.hero-bg-text');
  if (heroBgText) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      heroBgText.style.transform = `translate(-50%, calc(-50% + ${y * 0.2}px))`;
    }, { passive: true });
  }

  /* ─── Tool pills stagger on hover ──────────────────── */
  const toolPills = document.querySelectorAll('.tool-pill');
  toolPills.forEach((pill, i) => {
    pill.style.transitionDelay = (i * 40) + 'ms';
  });

});
