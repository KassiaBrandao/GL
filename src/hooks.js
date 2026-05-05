import { useEffect } from 'react';

export function useSmoothScroll() {
  useEffect(() => {
    const handler = (e) => {
      const el = e.target.closest('[data-scroll-to]');
      if (!el) return;
      const target = document.querySelector(el.getAttribute('data-scroll-to'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);
}

export function useNavScroll() {
  useEffect(() => {
    const nav = document.getElementById('nav');
    if (!nav) return;
    const onScroll = () => {
      if (window.scrollY > 30) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
}

export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal, .reveal-stagger, .empathy').forEach((el) => io.observe(el));

    const chapterIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('stuck');
          chapterIO.unobserve(en.target);
        }
      });
    }, { threshold: 0.4, rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('[data-chapter]').forEach((el) => chapterIO.observe(el));

    return () => {
      io.disconnect();
      chapterIO.disconnect();
    };
  }, []);
}

export function useBentoTyping() {
  useEffect(() => {
    const textEl = document.querySelector('[data-typing-text]');
    const likesEl = document.querySelector('[data-typing-likes]');
    const commentsEl = document.querySelector('[data-typing-comments]');
    if (!textEl || !likesEl || !commentsEl) return;

    const reviewText = 'Acabei o ep 8 e ainda estou em choque. Aquela cena? minha vida. ';
    let charIdx = 0;
    let likes = 0;
    let comments = 0;
    let timer;
    let cancelled = false;

    const tick = () => {
      if (cancelled) return;
      if (charIdx <= reviewText.length) {
        textEl.textContent = reviewText.slice(0, charIdx);
        charIdx++;
        if (charIdx % 8 === 0) {
          likes += Math.floor(Math.random() * 3) + 1;
          likesEl.textContent = likes;
        }
        if (charIdx % 18 === 0) {
          comments += 1;
          commentsEl.textContent = comments;
        }
        timer = setTimeout(tick, 80 + Math.random() * 80);
      } else {
        timer = setTimeout(() => {
          charIdx = 0;
          likes = 0;
          comments = 0;
          likesEl.textContent = '0';
          commentsEl.textContent = '0';
          textEl.textContent = '';
          tick();
        }, 3000);
      }
    };

    timer = setTimeout(tick, 1500);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);
}

export function useRatingCycle() {
  useEffect(() => {
    const stars = document.querySelectorAll('.viz-rating-stars span');
    const num = document.querySelector('.viz-rating-num strong');
    const seq = [
      [3, '3.0'],
      [4, '4.0'],
      [5, '5.0'],
      [4, '4.0'],
      [2, '2.0'],
    ];
    let i = 0;
    const id = setInterval(() => {
      const [n, label] = seq[i];
      stars.forEach((s, idx) => s.classList.toggle('lit', idx < n));
      if (num) num.textContent = label;
      i = (i + 1) % seq.length;
    }, 1800);
    return () => clearInterval(id);
  }, []);
}
