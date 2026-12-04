import { useState } from 'react';
import { ArrowUpRight, Check, Copy, MessageCircle } from 'lucide-react';
import { CONTACT_LINKS, WHATSAPP_URL } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

const DELAYS = ['', 'delay-75', 'delay-150', 'delay-200'] as const;

export function Contact() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2000);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-gutter-xl gap-y-gutter-lg">
          {CONTACT_LINKS.map((item, idx) => (
            <ScrollReveal key={item.id} delayClass={DELAYS[idx % DELAYS.length]}>
              <div className="border-t border-light-on-primary/30 pt-gutter-md flex items-center justify-between gap-gutter-md">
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
        </div>
      </div>
    </section>
  );
}
