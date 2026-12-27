import { WORKS_LIST, type WorkItem } from '../data/portfolioData';
import { SafeImage } from './SafeImage';
import { ScrollReveal } from './ScrollReveal';

interface WorksCarouselProps {
  onSelectWork: (work: WorkItem) => void;
}

export function WorksCarousel({ onSelectWork }: WorksCarouselProps) {
  const renderCard = (work: WorkItem, idx: number, isDuplicate: boolean) => (
    <article
      key={`${isDuplicate ? 'dup' : 'main'}-${work.id}`}
      aria-hidden={isDuplicate || undefined}
      className={`w-64 md:w-72 shrink-0 bg-light-surface-container-lowest ${
        work.highlighted
          ? 'border-2 border-light-secondary-container'
          : 'border border-light-outline-variant'
      } rounded-xl overflow-hidden flex flex-col shadow-sm transition-transform duration-state-change hover:-translate-y-1`}
    >
      <button
        type="button"
        tabIndex={isDuplicate ? -1 : 0}
        onClick={() => onSelectWork(work)}
        aria-label={`Ver detalhes do projeto ${work.title}`}
        className="w-full text-left flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
      >
        <div className="w-full aspect-[4/5] overflow-hidden bg-light-surface-container-low">
          <SafeImage
            src={work.image}
            alt={isDuplicate ? '' : work.alt}
            width={288}
            height={360}
            loading={!isDuplicate && idx < 4 ? 'eager' : 'lazy'}
            decoding="async"
            className={`w-full h-full ${
              work.fit === 'contain' ? 'object-contain' : 'object-cover'
            }`}
            fallbackTitle={work.title}
          />
        </div>
        <div className="p-gutter-md bg-light-surface-container-lowest border-t border-light-outline-variant">
          <h3 className="font-title text-label-lg text-light-on-surface">{work.title}</h3>
        </div>
      </button>
    </article>
  );

  return (
    <section
      id="trabalhos"
      className="bg-light-surface py-gutter-xl md:py-section border-b border-light-outline-variant overflow-hidden"
    >
      <ScrollReveal
        wrapperClassName="max-w-6xl mx-auto px-4 sm:px-page-margin mb-gutter-xl"
        className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md"
      >
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary uppercase">
            Trabalhos
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Flyers, carrosséis e peças visuais produzidas para redes sociais.
          </p>
        </div>
        <span className="font-body text-label-sm text-light-on-surface-variant">
          PASSE O RATO PARA PAUSAR
        </span>
      </ScrollReveal>

      <ScrollReveal
        delayClass="delay-100"
        wrapperClassName="w-full overflow-hidden"
        className="trabalhos-marquee-wrap w-full overflow-hidden py-1"
      >
        <div id="trabalhos-track" className="animate-trabalhos-marquee gap-gutter-lg px-gutter-md">
          {WORKS_LIST.map((work, idx) => renderCard(work, idx, false))}
          {WORKS_LIST.map((work, idx) => renderCard(work, idx, true))}
        </div>
      </ScrollReveal>
    </section>
  );
}
