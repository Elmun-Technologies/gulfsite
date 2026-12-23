'use client';

/**
 * REKLAMA LANDINGI — klient qismlari (/free-sample)
 * ----------------------------------------------------------------
 * Rasmli soha plitkasi bosilganda forma ichidagi soha tanlanadi, shuning
 * uchun tanlangan soha umumiy kontekstda turadi. Yuborish mantiqi (validatsiya,
 * /api/leads, Meta `Lead`) — `GffLeadForm` da, bu yerda takrorlanmaydi.
 */

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Phone } from 'lucide-react';
import { GffLeadForm, type LeadFormProps } from '@/components/lead/GffLeadForm';
import { track } from '@/lib/analytics';
import { cn } from '@/lib/utils';

export const FORM_ID = 'ariza';

const IndustryCtx = createContext<{
  value: string;
  set: (id: string) => void;
  sent: boolean;
  setSent: (v: boolean) => void;
}>({ value: '', set: () => {}, sent: false, setSent: () => {} });

export function LandingProvider({ children }: { children: ReactNode }) {
  const [value, set] = useState('');
  const [sent, setSent] = useState(false);
  return <IndustryCtx.Provider value={{ value, set, sent, setSent }}>{children}</IndustryCtx.Provider>;
}

export function LandingForm(props: LeadFormProps) {
  const { value, set, sent, setSent } = useContext(IndustryCtx);
  // forma qisqa "Rahmat" blokiga almashadi — telefonda u ekrandan yuqorida qolib ketardi
  useEffect(() => {
    if (sent) document.getElementById(FORM_ID)?.scrollIntoView({ block: 'start' });
  }, [sent]);
  return (
    // id forma ichida emas: yuborilgandan keyin forma "Rahmat" blokiga almashadi, langar esa qolishi kerak
    <div id={FORM_ID} className="flex min-w-0 flex-1 basis-[400px] max-tab:basis-auto">
      <GffLeadForm {...props} industryPills industryValue={value} onIndustryChange={set} onSubmitted={() => setSent(true)} className="w-full" />
    </div>
  );
}

export function IndustryTile({ id, children, className }: { id: string; children: ReactNode; className?: string }) {
  const { set } = useContext(IndustryCtx);
  return (
    <a
      href={`#${FORM_ID}`}
      onClick={() => {
        set(id);
        track.cta(`industry_${id}`, 'landing');
      }}
      className={className}
    >
      {children}
    </a>
  );
}

/** Telefon / Telegram havolasi — bosilganda Meta `Contact` hodisasi */
export function LandingContact({
  kind,
  href,
  value,
  ariaLabel,
  className,
}: {
  kind: 'phone' | 'telegram';
  href: string;
  value: string;
  ariaLabel?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      target={kind === 'telegram' ? '_blank' : undefined}
      rel={kind === 'telegram' ? 'noopener noreferrer' : undefined}
      onClick={() => (kind === 'phone' ? track.phoneClick('landing', value) : track.telegramClick('landing'))}
      className={className}
    >
      {kind === 'phone' ? <Phone size={18} strokeWidth={1.8} aria-hidden /> : null}
      <span className={cn(kind === 'phone' && 'max-tab:hidden')}>{value}</span>
    </a>
  );
}

/** Telefonda pastki tugma — forma ham, yakuniy tugma ham ko'rinmayotganda va ariza hali yuborilmaganda */
export function LandingStickyCta({ label }: { label: string }) {
  const { sent } = useContext(IndustryCtx);
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setShow(visible.size === 0);
    });
    document.querySelectorAll(`#${FORM_ID}, [data-landing-cta]`).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  if (!show || sent) return null;
  return (
    <div
      className="fixed inset-x-3 bottom-3 z-[95] tab:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <a href={`#${FORM_ID}`} onClick={() => track.cta('sticky', 'landing')} className="btn btn--primary btn--lg w-full">
        {label}
      </a>
    </div>
  );
}
