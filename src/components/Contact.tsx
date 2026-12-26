import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, ChevronRight, Copy, MessageCircle, X } from 'lucide-react';
import {
  DIRECT_CONTACTS,
  SOCIAL_HANDLE,
  SOCIAL_LINKS,
  WHATSAPP_URL,
} from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

const DELAYS = ['', 'delay-75', 'delay-150'] as const;

export function Contact() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [socialOpen, setSocialOpen] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!socialOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSocialOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [socialOpen]);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2000);
    } catch {
      // Ignored if clipboard permissions are blocked
    }
  };

  return (
    <section
      id="contactos"
      className="bg-light-primary text-light-on-primary py-gutter-xl md:py-section"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-page-margin flex flex-col gap-gutter-xl">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary uppercase">
              Contactos
            </h2>
            <p className="font-body text-body-lg text-light-on-primary max-w-prose">
              Vamos posicionar a sua empresa nas redes sociais e atrair mais clientes?
            </p>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-lg transition-opacity duration-state-change hover:opacity-90 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary-container"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Falar no WhatsApp Agora</span>
          </a>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-gutter-xl gap-y-gutter-lg items-stretch">
          {DIRECT_CONTACTS.map((item, idx) => (
            <ScrollReveal
              key={item.id}
              delayClass={DELAYS[idx % DELAYS.length]}
              wrapperClassName="h-full"
              className="h-full"
            >
              <div className="h-full border-t border-light-on-primary/30 pt-gutter-md flex items-center justify-between gap-gutter-md">
                <a
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="flex-1 flex items-center justify-between gap-gutter-md hover:opacity-80 transition-opacity duration-state-change min-w-0"
                >
                  <div className="flex flex-col gap-gutter-xs min-w-0">
                    <span className="font-body text-label-sm text-light-secondary-container">
                      {item.label}
                    </span>
                    <span className="font-title text-title-md text-light-on-primary tabular-nums break-words">
                      {item.value}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-light-secondary-container shrink-0"
                    aria-hidden="true"
                  />
                </a>

                {item.copyValue && (
                  <button
                    type="button"
                    onClick={() => handleCopy(item.id, item.copyValue!)}
                    aria-label={`Copiar ${item.label}`}
                    title={copiedId === item.id ? 'Copiado!' : `Copiar ${item.label}`}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-on-primary/30 text-light-secondary-container hover:bg-light-on-primary/10 transition-colors duration-state-change shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary-container"
                  >
                    {copiedId === item.id ? (
                      <Check className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                )}
              </div>
            </ScrollReveal>
          ))}

          {/* Single compact rectangle opening all social networks */}
          <ScrollReveal delayClass="delay-150" wrapperClassName="h-full" className="h-full">
            <button
              type="button"
              onClick={() => setSocialOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={socialOpen}
              className="w-full h-full border border-light-on-primary/35 bg-light-on-primary/10 hover:bg-light-on-primary/15 rounded-lg px-gutter-md py-gutter-md flex items-center justify-between gap-gutter-md text-left transition-colors duration-state-change cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary-container"
            >
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <span className="font-body text-label-sm text-light-secondary-container">
                  REDES SOCIAIS
                </span>
                <span className="font-title text-title-md text-light-on-primary truncate">
                  {SOCIAL_HANDLE}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 font-body text-label-sm text-light-secondary-container whitespace-nowrap shrink-0">
                <span>Abrir</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </button>
          </ScrollReveal>
        </div>
      </div>

      {socialOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="social-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-inverse-surface/80 backdrop-blur-sm"
          onClick={() => setSocialOpen(false)}
        >
          <div
            className="relative w-full max-w-md bg-light-surface-bright text-light-on-surface border border-light-outline-variant rounded-xl shadow-lg p-6 flex flex-col gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-4">
              <div className="flex flex-col gap-1">
                <h3
                  id="social-modal-title"
                  className="font-headline text-headline-md text-light-primary uppercase"
                >
                  Redes Sociais
                </h3>
                <div className="flex items-center gap-2 text-body-md text-light-on-surface-variant">
                  <span>{SOCIAL_HANDLE}</span>
                  <button
                    type="button"
                    onClick={() => handleCopy('social-handle', SOCIAL_HANDLE)}
                    aria-label="Copiar nome de utilizador"
                    className="inline-flex items-center gap-1 text-label-sm text-light-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    {copiedId === 'social-handle' ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSocialOpen(false)}
                aria-label="Fechar redes sociais"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col divide-y divide-light-outline-variant">
              {SOCIAL_LINKS.map((network) => (
                <a
                  key={network.id}
                  href={network.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 flex items-center justify-between gap-4 hover:text-light-primary transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-light-on-surface">
                      {network.label}
                    </span>
                    <span className="font-body text-label-sm text-light-on-surface-variant">
                      {network.value}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
