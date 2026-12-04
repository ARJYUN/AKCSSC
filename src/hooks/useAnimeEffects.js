import { useEffect } from 'react';
import anime from 'animejs';

export function useAnimeEffects() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const $ = (s, c) => Array.prototype.slice.call((c || document).querySelectorAll(s));
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;

    /* Hero -> About sticky scroll effect */
    const hs = $('header.hero')[0];
    const hw = $('.hero .wrap')[0];
    const gh = $('.ghost')[0];
    const ls = $('.mark span');

    const isMobileView = () => !fine || window.innerWidth <= 860;

    function applyHeroScroll(y) {
      if (!hs || !hw || !gh) return;
      const hh = hs.offsetHeight;
      const p = Math.min(1, Math.max(0, y / hh));
      hs.style.visibility = y >= hh ? 'hidden' : 'visible';
      if (rm || y > hh) return;
      hw.style.transform = 'translate3d(0,' + (-p * 9).toFixed(3) + 'vh,0) scale(' + (1 - p * 0.16).toFixed(4) + ')';
      hw.style.opacity = Math.max(0, 1 - p * 1.35).toFixed(4);
      if (!isMobileView()) {
        hw.style.filter = 'blur(' + (p * 8).toFixed(1) + 'px)';
      } else if (hw.style.filter) {
        hw.style.filter = '';
      }
      gh.style.transform = 'translate3d(0,' + (-p * 18).toFixed(3) + 'vh,0) scale(' + (1 + p * 0.5).toFixed(4) + ')';
      gh.style.opacity = Math.max(0, 1 - p * 1.6).toFixed(4);
    }

    /* Hero wordmark travels down into the About heading, driven by scroll */
    const mk = $('.mark')[0];
    const abw = document.getElementById('abw');
    const abt = $('.abt')[0];
    let cleanupFlyer = null;

    if (!rm && mk && abw) {
      const fl = document.createElement('div');
      fl.className = 'mark flyer';
      fl.setAttribute('aria-hidden', 'true');
      fl.innerHTML = mk.innerHTML;
      document.body.appendChild(fl);
      const fs = $('span', fl);

      let M, T, O, S1 = 1;
      let lastWidth = window.innerWidth;
      let smoothY = window.scrollY;
      let targetY = window.scrollY;
      let rafId = null;
      let lastTime = 0;

      const cl = (x) => Math.max(0, Math.min(1, x));

      const renderFrame = (yNow, ySmoothed) => {
        applyHeroScroll(ySmoothed);
        if (!M || !T || !O) return;
        const k = cl(ySmoothed / S1);
        const e = k * k * (3 - 2 * k);
        const s = 1 + (T.w / M.w - 1) * e;
        const f = cl((k - 0.88) / 0.12);
        const px = M.l + (T.l - M.l) * e;
        const py = M.t + ((T.t - yNow) - M.t) * e;
        fl.style.transform = 'translate3d(' + (px - s * O.x).toFixed(2) + 'px,' + (py - s * O.y).toFixed(2) + 'px,0) scale(' + s.toFixed(4) + ')';
        const showFlyer = yNow > 1 || ySmoothed > 0.5;
        fl.style.opacity = showFlyer ? (1 - f).toFixed(4) : '0';
        mk.style.visibility = showFlyer ? 'hidden' : 'visible';
        abw.style.opacity = f.toFixed(4);
        if (abt) abt.style.opacity = cl((k - 0.55) / 0.3).toFixed(4);
      };

      const tick = (now) => {
        targetY = window.scrollY;
        const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
        lastTime = now;

        if (isMobileView()) {
          const factor = 1 - Math.exp(-16 * dt);
          smoothY += (targetY - smoothY) * factor;
          if (Math.abs(targetY - smoothY) < 0.25) {
            smoothY = targetY;
          }
        } else {
          smoothY = targetY;
        }

        renderFrame(targetY, smoothY);

        if (Math.abs(targetY - smoothY) > 0.25) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          rafId = null;
          lastTime = 0;
        }
      };

      const onScroll = () => {
        targetY = window.scrollY;
        if (rafId === null) {
          rafId = window.requestAnimationFrame(tick);
        }
      };

      const meas = () => {
        if (!ls.length || !fs.length) return;
        const prevHwTransform = hw ? hw.style.transform : '';
        const prevHwFilter = hw ? hw.style.filter : '';
        const prevMkVis = mk.style.visibility;
        const prevFlTransform = fl.style.transform;

        if (hw) {
          hw.style.transform = 'none';
          hw.style.filter = 'none';
        }
        mk.style.visibility = 'visible';
        fl.style.transform = 'none';

        const a = ls[0].getBoundingClientRect();
        const b = ls[ls.length - 1].getBoundingClientRect();
        const c = abw.getBoundingClientRect();
        const g = fs[0].getBoundingClientRect();
        M = { l: a.left, t: a.top, w: b.right - a.left };
        T = { l: c.left, t: c.top + window.scrollY, w: c.width };
        O = { x: g.left, y: g.top };
        S1 = Math.max(300, T.t - window.innerHeight * 0.4);

        if (hw) {
          hw.style.transform = prevHwTransform;
          hw.style.filter = prevHwFilter;
        }
        mk.style.visibility = prevMkVis;
        fl.style.transform = prevFlTransform;

        smoothY = window.scrollY;
        targetY = window.scrollY;
        renderFrame(targetY, smoothY);
      };

      const onResize = () => {
        const w = window.innerWidth;
        if (isMobileView() && w === lastWidth) return;
        lastWidth = w;
        meas();
      };

      meas();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onResize);
      window.addEventListener('load', meas);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(meas);
      }
      const measTimer = setTimeout(meas, 100);

      cleanupFlyer = () => {
        clearTimeout(measTimer);
        if (rafId !== null) window.cancelAnimationFrame(rafId);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('load', meas);
        if (fl.parentNode) fl.parentNode.removeChild(fl);
      };
    } else {
      const simpleScroll = () => applyHeroScroll(window.scrollY);
      window.addEventListener('scroll', simpleScroll, { passive: true });
      window.addEventListener('resize', simpleScroll);
      simpleScroll();
      cleanupFlyer = () => {
        window.removeEventListener('scroll', simpleScroll);
        window.removeEventListener('resize', simpleScroll);
      };
    }

    if (rm) {
      return () => {
        if (cleanupFlyer) cleanupFlyer();
      };
    }

    /* Scroll reveal helper */
    const observers = [];
    function io(sel, fn, th) {
      const els = $(sel);
      els.forEach((e) => { e.style.opacity = 0; });
      const o = new IntersectionObserver((en) => {
        let k = 0;
        en.forEach((x) => {
          if (x.isIntersecting) {
            o.unobserve(x.target);
            fn(x.target, k++);
          }
        });
      }, { threshold: th || 0.2 });
      els.forEach((e) => { o.observe(e); });
      observers.push(o);
    }

    io('h2:not(#abh)', (e) => {
      anime({
        targets: e,
        opacity: [0, 1],
        clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)'],
        translateX: [-50, 0],
        letterSpacing: ['.16em', '.01em'],
        duration: 1300,
        easing: 'easeOutExpo'
      });
    }, 0.3);

    io('.tag', (e) => {
      const s = e.textContent;
      const o = { n: 0 };
      e.style.opacity = 1;
      anime({
        targets: o,
        n: s.length,
        round: 1,
        duration: 800,
        easing: 'linear',
        update: () => {
          e.textContent = s.slice(0, o.n) + (o.n < s.length ? '_' : '');
        }
      });
    }, 0.5);

    io('.photo,.host-card', (e, i) => {
      const d = e.classList.contains('host-card') ? 70 : -70;
      const im = $('img', e)[0];
      anime({
        targets: e,
        opacity: [0, 1],
        translateX: [d, 0],
        rotate: [d / 18, 0],
        scale: [0.92, 1],
        duration: 1200,
        delay: i * 120,
        easing: 'easeOutExpo'
      });
      if (im) {
        anime({ targets: im, scale: [1.5, 1], duration: 2000, easing: 'easeOutExpo' });
      }
    });

    io('.copy p', (e, i) => {
      anime({
        targets: e,
        opacity: [0, 1],
        translateY: [36, 0],
        duration: 900,
        delay: i * 120,
        easing: 'easeOutCubic'
      });
    });

    io('.days span', (e, i) => {
      anime({
        targets: e,
        opacity: [0, 1],
        scale: [0, 1],
        rotate: [-25, 0],
        duration: 750,
        delay: i * 150,
        easing: 'easeOutBack'
      });
    });

    /* Calendar wave-in */
    const cells = $('.grid div');
    anime.set(cells, { opacity: 0, scale: 0 });
    io('.grid', (g) => {
      g.style.opacity = 1;
      anime({
        targets: cells,
        opacity: 1,
        scale: 1,
        delay: anime.stagger(45, { grid: [7, 3], from: 'center' }),
        duration: 700,
        easing: 'easeOutBack',
        complete: () => {
          cells.forEach((c) => {
            c.style.transform = '';
          });
        }
      });
    }, 0.3);

    /* Tickets rise, price count-up, 3D tilt */
    io('.tier', (e, i) => {
      const p = $('.price', e)[0];
      const n = parseInt(p.textContent.replace(/\D/g, ''), 10);
      const o = { v: 0 };
      p.textContent = '₹0';
      anime({
        targets: e,
        opacity: [0, 1],
        translateY: [100, 0],
        rotate: [(i - 1) * 4, 0],
        duration: 1100,
        delay: i * 170,
        easing: 'easeOutBack',
        complete: () => {
          e.style.transform = '';
          e.classList.add('live');
        }
      });
      anime({
        targets: o,
        v: n,
        round: 1,
        duration: 1500,
        delay: i * 170 + 250,
        easing: 'easeOutExpo',
        update: () => {
          p.textContent = '₹' + o.v;
        }
      });
    }, 0.25);

    if (fine) {
      $('.tier').forEach((t) => {
        t.addEventListener('mousemove', (e) => {
          if (!t.classList.contains('live')) return;
          const r = t.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width;
          const y = (e.clientY - r.top) / r.height;
          t.style.setProperty('--rx', ((0.5 - y) * 14).toFixed(1) + 'deg');
          t.style.setProperty('--ry', ((x - 0.5) * 14).toFixed(1) + 'deg');
          t.style.setProperty('--mx', (x * 100) + '%');
          t.style.setProperty('--my', (y * 100) + '%');
        });
        t.addEventListener('mouseleave', () => {
          t.style.setProperty('--rx', '0deg');
          t.style.setProperty('--ry', '0deg');
        });
      });
    }

    /* Magnetic buttons */
    if (fine) {
      $('.btn').forEach((b) => {
        b.addEventListener('mousemove', (e) => {
          const r = b.getBoundingClientRect();
          anime.set(b, {
            translateX: (e.clientX - r.left - r.width / 2) * 0.3,
            translateY: (e.clientY - r.top - r.height / 2) * 0.4
          });
        });
        b.addEventListener('mouseleave', () => {
          anime({
            targets: b,
            translateX: 0,
            translateY: 0,
            duration: 900,
            easing: 'easeOutElastic(1,.4)'
          });
        });
      });
    }

    io('.chip', (e, i) => {
      anime({
        targets: e,
        opacity: [0, 1],
        translateY: [60, 0],
        rotate: [i % 2 ? 5 : -5, 0],
        duration: 900,
        delay: i * 140,
        easing: 'easeOutExpo'
      });
    });

    /* Host poster entrance */
    io('.hp-img', (e) => {
      anime({
        targets: e,
        opacity: [0, 1],
        scale: [1.12, 1],
        duration: 1600,
        easing: 'easeOutExpo'
      });
    }, 0.2);

    io('.hp-lab', (e) => {
      anime({
        targets: e,
        opacity: [0, 1],
        translateX: [160, 0],
        duration: 1100,
        easing: 'easeOutExpo'
      });
    }, 0.3);

    io('.ev-card', (e, i) => {
      anime({
        targets: e,
        opacity: [0, 1],
        translateY: [48, 0],
        duration: 850,
        delay: i * 110,
        easing: 'easeOutExpo',
        complete: () => {
          e.style.transform = '';
        }
      });
    }, 0.12);

    io('.sch-card', (e, i) => {
      anime({
        targets: e,
        opacity: [0, 1],
        translateY: [44, 0],
        duration: 850,
        delay: i * 110,
        easing: 'easeOutExpo',
        complete: () => {
          e.style.transform = '';
        }
      });
    }, 0.12);

    /* Gallery entrance */
    const gx = $('.gx')[0];
    const gps = $('.gp');
    if (gx && gps.length > 0) {
      anime.set(gps, { opacity: 0, translateY: 70 });
      let revealed = false;
      const revealGallery = (container) => {
        if (revealed) return;
        revealed = true;
        const targetGx = container || gx;
        if (targetGx) targetGx.style.opacity = '1';
        anime({
          targets: gps,
          opacity: 1,
          translateY: 0,
          delay: anime.stagger(90),
          duration: 900,
          easing: 'easeOutExpo'
        });
      };

      io('.gx', (g) => {
        revealGallery(g);
      }, 0.05);

      // Failsafe: guarantee gallery is visible even before or without scroll
      setTimeout(() => {
        revealGallery(gx);
      }, 600);
    }

    return () => {
      if (cleanupFlyer) cleanupFlyer();
      observers.forEach((o) => o.disconnect());
    };
  }, []);
}
