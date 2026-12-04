import { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { SERVICES_LIST, WHATSAPP_URL } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

const DELAYS = ['', 'delay-75', 'delay-150', 'delay-200'] as const;

export function Services() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleService = (id: string) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="atuacao"
      className="bg-light-surface-bright py-gutter-xl md:py-section border-b border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-page-margin flex flex-col gap-gutter-xl">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary uppercase">
            Área de Atuação
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
            Quatro frentes integradas para posicionar a sua empresa e transformar atenção em clientes.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl items-start">
          {SERVICES_LIST.map((service, idx) => {
            const isExpanded = expandedId === service.id;
            return (
              <ScrollReveal key={service.id} delayClass={DELAYS[idx % DELAYS.length]}>
                <article
                  className={`border-t-4 ${
                    service.accent === 'primary'
                      ? 'border-light-primary'
                      : 'border-light-secondary-container'
                  } pt-gutter-md flex flex-col gap-gutter-sm`}
                >
                  <h3 className="font-title text-title-md text-light-on-surface">{service.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {service.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => toggleService(service.id)}
                    aria-expanded={isExpanded}
                    className="self-start inline-flex items-center gap-1.5 font-body text-label-sm text-light-primary hover:underline py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span>{isExpanded ? 'Ocultar entregas' : 'Ver entregas'}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="pt-gutter-xs border-t border-light-outline-variant flex flex-col gap-gutter-sm">
                      <ul className="flex flex-col gap-1.5 text-body-md text-light-on-surface-variant">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-light-primary font-semibold" aria-hidden="true">
                              ·
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <a
                        href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                          `Olá Leandro, tenho interesse no serviço de ${service.title}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="self-start inline-flex items-center gap-1 font-body text-label-sm text-light-primary hover:underline"
                      >
                        <span>Solicitar proposta</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
