import { ArrowRight } from 'lucide-react';
import { HERO_STATS, PROFILE_IMAGE, WHATSAPP_URL } from '../data/portfolioData';
import { SafeImage } from './SafeImage';
import { ScrollReveal } from './ScrollReveal';

export function Hero() {
  return (
    <section id="hero" className="bg-light-surface-bright overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-page-margin pt-gutter-lg pb-gutter-xl md:py-section flex flex-col gap-gutter-lg">
        <ScrollReveal className="flex flex-col items-start gap-gutter-xs border-b-2 border-light-primary pb-gutter-md min-w-0">
          <span className="font-body text-label-sm text-light-primary uppercase tracking-widest">
            LEANDRO MANUEL GODINHO REAL
          </span>
          <h1 className="w-full max-w-full font-display text-[clamp(2.5rem,12.2vw,8.25rem)] leading-[0.9] text-light-primary uppercase tracking-tight whitespace-nowrap">
            SOCIAL MEDIA
          </h1>
        </ScrollReveal>

        <div className="relative md:grid md:grid-cols-12 md:gap-gutter-xl md:items-center">
          <ScrollReveal
            delayClass="delay-75"
            wrapperClassName="md:col-span-5 md:order-2 min-w-0"
            className="flex flex-col gap-gutter-sm"
          >
            <div className="relative w-full min-h-[430px] aspect-[4/5] md:min-h-0 md:max-w-sm md:mx-auto md:aspect-square bg-light-primary rounded-xl overflow-hidden border border-light-outline-variant">
              <SafeImage
                src={PROFILE_IMAGE}
                alt="Fotografia de Leandro Manuel Godinho Real"
                width={600}
                height={600}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="w-full h-full object-cover object-top relative z-0"
                fallbackTitle="Leandro Real"
                fallbackSubtitle="Social Media · Moçambique"
                darkFallback
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10 z-10 pointer-events-none md:hidden"
              />
            </div>
            <div
              className="h-1.5 w-full md:max-w-sm md:mx-auto bg-light-primary rounded-full"
              aria-hidden="true"
            />
          </ScrollReveal>

          <ScrollReveal
            wrapperClassName="absolute inset-x-0 bottom-[14px] z-20 p-5 md:static md:inset-auto md:p-0 md:col-span-7 md:order-1 min-w-0"
            className="flex flex-col items-start text-left gap-gutter-sm md:gap-gutter-md"
          >
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-white md:text-light-on-surface uppercase tracking-tight text-balance">
              Portfólio
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-white/95 md:text-light-on-surface-variant max-w-xl text-pretty">
              Ajudo empresas a posicionarem-se nas redes sociais com estratégia, roteiro e edição para atrair mais clientes.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-sm md:gap-gutter-md pt-gutter-xs">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-5 py-3 md:px-gutter-lg md:py-gutter-md rounded-full bg-light-primary text-light-on-primary font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary-container"
              >
                Falar no WhatsApp
              </a>
              <a
                href="#trabalhos"
                className="inline-flex items-center justify-center gap-gutter-sm px-5 py-3 md:px-gutter-lg md:py-gutter-md rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-lg transition-opacity duration-state-change hover:opacity-90 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>Ver Trabalhos</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>

      <div className="bg-light-inverse-surface text-light-inverse-on-surface border-y border-light-outline-variant">
        <ScrollReveal
          wrapperClassName="max-w-6xl mx-auto px-4 sm:px-page-margin py-gutter-lg"
          className="grid grid-cols-2 md:grid-cols-4 gap-gutter-lg"
        >
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-gutter-xs min-w-0">
              <span className="font-display text-headline-lg-mobile md:text-headline-lg text-light-secondary-container tabular-nums">
                {stat.value}
              </span>
              <span className="font-body text-label-sm text-light-inverse-on-surface">
                {stat.label}
              </span>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
