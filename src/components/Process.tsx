import { MARQUEE_SUMMARY_TEXT, PROCESS_STEPS, WHATSAPP_URL } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

const DELAYS = ['', 'delay-100', 'delay-200'] as const;

export function Process() {
  return (
    <>
      <section
        id="processo"
        className="bg-light-surface-bright py-gutter-xl md:py-section border-b border-light-outline-variant"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-page-margin flex flex-col gap-gutter-xl">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary uppercase">
              Como Trabalho
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              Do planeamento aos relatórios mensais, com acompanhamento contínuo para a tua empresa.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
            {PROCESS_STEPS.map((step, idx) => (
              <ScrollReveal key={step.index} delayClass={DELAYS[idx % DELAYS.length]}>
                <div
                  className={`border-t-2 ${
                    step.accent === 'primary'
                      ? 'border-light-primary'
                      : 'border-light-secondary-container'
                  } pt-gutter-md flex flex-col gap-gutter-xs`}
                >
                  <span className="font-body text-label-sm text-light-primary tabular-nums">
                    {step.index}
                  </span>
                  <h3 className="font-title text-title-md text-light-on-surface">{step.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {step.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com Leandro Real no WhatsApp 833844852"
        className="block bg-light-secondary-container text-light-on-secondary-container py-gutter-md overflow-hidden border-b border-light-primary hover:opacity-95 transition-opacity duration-state-change"
      >
        <div className="trabalhos-marquee-wrap w-full overflow-hidden">
          <div className="animate-trabalhos-marquee gap-gutter-xl items-center">
            <span className="font-headline text-title-lg uppercase tracking-wide shrink-0">
              {MARQUEE_SUMMARY_TEXT}
            </span>
            <span
              aria-hidden="true"
              className="font-headline text-title-lg uppercase tracking-wide shrink-0"
            >
              {MARQUEE_SUMMARY_TEXT}
            </span>
          </div>
        </div>
      </a>
    </>
  );
}
