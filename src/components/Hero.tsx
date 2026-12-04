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

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center">
          <ScrollReveal
            wrapperClassName="md:col-span-7 min-w-0"
            className="flex flex-col items-start text-left gap-gutter-md"
          >
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface uppercase tracking-tight text-balance">
              Portfólio
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-xl text-pretty">
              Ajudo empresas a posicionarem-se nas redes sociais com estratégia, roteiro e edição para atrair mais clientes.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Falar no WhatsApp
              </a>
              <a
                href="#trabalhos"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-lg transition-opacity duration-state-change hover:opacity-90 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>Ver Trabalhos</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal
            delayClass="delay-100"
            wrapperClassName="md:col-span-5 min-w-0"
            className="flex flex-col gap-gutter-sm"
          >
            <div className="relative w-full bg-light-primary rounded-xl pt-gutter-lg px-gutter-md flex items-end justify-center overflow-hidden min-h-[280px] md:min-h-[340px]">
              <div
                className="absolute top-gutter-md right-gutter-md w-4 h-4 rounded-full bg-light-secondary-container"
                aria-hidden="true"
              />
              <SafeImage
                src={PROFILE_IMAGE}
                alt="Fotografia de Leandro Manuel Godinho Real"
                className="w-full max-w-xs md:max-w-sm h-auto object-contain object-bottom relative z-10"
                fallbackTitle="Leandro Real"
                fallbackSubtitle="Social Media · Moçambique"
                darkFallback
              />
            </div>
            <div className="h-1.5 w-full bg-light-primary rounded-full" aria-hidden="true" />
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
