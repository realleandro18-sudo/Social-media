import { EDUCATION_LIST } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

const DELAYS = ['', 'delay-75', 'delay-150', 'delay-200'] as const;

export function Education() {
  return (
    <section
      id="formacao"
      className="bg-light-surface-container-low py-gutter-xl md:py-section border-b border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-page-margin flex flex-col gap-gutter-xl">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b-2 border-light-primary pb-gutter-md">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary uppercase">
            Formações
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Percurso académico, cursos práticos e experiência profissional.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-gutter-xl gap-y-gutter-lg">
          {EDUCATION_LIST.map((item, idx) => (
            <ScrollReveal key={item.title} delayClass={DELAYS[idx % DELAYS.length]}>
              <article
                className={`${
                  item.highlighted
                    ? 'border-t-2 border-light-secondary-container'
                    : 'border-t border-light-outline-variant'
                } pt-gutter-lg flex flex-col gap-gutter-xs`}
              >
                <div className="flex items-baseline justify-between gap-gutter-md">
                  <h3 className="font-title text-title-md text-light-on-surface">{item.title}</h3>
                  <span className="font-body text-label-sm text-light-primary tabular-nums shrink-0">
                    {item.period}
                  </span>
                </div>
                <p className="font-body text-label-sm text-light-on-surface-variant">
                  {item.institution}
                </p>
                {item.description && (
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {item.description}
                  </p>
                )}
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
