'use client';

/**
 * /namuna — SAHIFA HARAKATI (render qilmaydi)
 * ----------------------------------------------------------------
 * Server sahifadagi tayyor DOM'ga yengil harakat beradi, React holati
 * ishlatilmaydi (setState yo'q — faqat class almashtirish):
 *   · header: 40px dan keyin to'q fon
 *   · pastki panel (telefon): hero'dan o'tgach chiqadi, forma ochiqligida yashirinadi
 *   · h1 dagi so'z: soha nomlari almashib turadi
 *   · `.nl-rv` bloklar: ekranga kirganda paydo bo'ladi
 *   · `data-call` havolalari: qo'ng'iroq hodisasi (analitika)
 *   · Meta PageView serverdan (CAPI): piksel rozilikdan oldin yuklanmaydi,
 *     shuning uchun reklamadan kelgan tashrifni server ham yuboradi
 *     (eventID brauzer Pixel'i bilan bir xil — ikki marta sanalmaydi)
 * `prefers-reduced-motion` da so'z almashmaydi, bloklar darhol ko'rinadi.
 */

import { useEffect } from 'react';
import { track } from '@/lib/analytics';
import { captureFbclid, metaClickIds, pageviewEventId } from '@/lib/meta-click';
import { getConsent } from '@/components/layout/CookieConsent';
import { apiUrl } from '@/lib/api-base';

export function NamunaFx() {
  useEffect(() => {
    const consent = getConsent();
    if (consent === 'necessary') return;
    captureFbclid();
    const { fbc, fbp } = metaClickIds();
    try {
      void fetch(apiUrl('/api/meta/pv'), {
        method: 'POST',
        keepalive: true,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ eventId: pageviewEventId(), url: window.location.href.split('#')[0], fbc, fbp, consent }),
      }).catch(() => undefined);
    } catch {
      /* analitika sahifani buzmasin */
    }
  }, []);

  useEffect(() => {
    const root = document.getElementById('nl');
    if (!root) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---- paydo bo'lish: ekranda turganlari darhol ko'rinadi ---- */
    const items = Array.from(root.querySelectorAll<HTMLElement>('.nl-rv'));
    let io: IntersectionObserver | null = null;
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-vis'));
    } else {
      const h = window.innerHeight;
      items.forEach((el) => {
        if (el.getBoundingClientRect().top < h) el.classList.add('is-vis');
      });
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            e.target.classList.add('is-vis');
            io?.unobserve(e.target);
          }
        },
        { threshold: 0.15 },
      );
      items.forEach((el) => {
        if (!el.classList.contains('is-vis')) io?.observe(el);
      });
    }
    root.classList.remove('nl-nojs');

    /* ---- header foni + pastki panel ---- */
    const hd = document.getElementById('nl-hd');
    const stk = document.getElementById('nl-stk');
    const onScroll = () => {
      const y = window.scrollY;
      hd?.classList.toggle('is-sc', y > 40);
      stk?.classList.toggle('is-on', y > window.innerHeight * 0.7 && !document.documentElement.dataset.nlSheet);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    /* ---- h1 dagi almashinadigan so'z ---- */
    let timer = 0;
    const words = Array.from(document.querySelectorAll<HTMLElement>('#nl-rot > span'));
    if (!reduce && words.length > 1) {
      let i = 0;
      timer = window.setInterval(() => {
        const cur = words[i];
        cur.classList.remove('is-on');
        cur.classList.add('is-out');
        window.setTimeout(() => cur.classList.remove('is-out'), 500);
        i = (i + 1) % words.length;
        words[i].classList.add('is-on');
      }, 2200);
    }

    /* ---- qo'ng'iroq bosilishi ---- */
    const onClick = (ev: MouseEvent) => {
      const a = (ev.target as Element | null)?.closest<HTMLAnchorElement>('a[data-call]');
      if (!a) return;
      const phone = a.getAttribute('href')?.replace('tel:', '') ?? '';
      track.phoneClick(`namuna-${a.dataset.call}`, phone);
    };
    document.addEventListener('click', onClick);

    return () => {
      io?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.clearInterval(timer);
      document.removeEventListener('click', onClick);
    };
  }, []);

  return null;
}
