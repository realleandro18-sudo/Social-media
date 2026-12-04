import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { WHATSAPP_URL, type WorkItem } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  work: WorkItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectModal({ work, onClose, onPrev, onNext }: ProjectModalProps) {
  useEffect(() => {
    if (!work) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [work, onClose, onPrev, onNext]);

  if (!work) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-light-inverse-surface/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-light-surface-bright border border-light-outline-variant rounded-xl shadow-lg grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela"
          className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-bright border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="md:col-span-5 bg-light-surface-container-low p-6 flex items-center justify-center border-b md:border-b-0 md:border-r border-light-outline-variant">
          <div className="w-full max-w-[320px] aspect-[4/5] rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
            <SafeImage
              src={work.image}
              alt={work.alt}
              className="w-full h-full object-contain"
              fallbackTitle={work.title}
              fallbackSubtitle={work.kicker}
            />
          </div>
        </div>

        <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2 text-label-sm text-light-primary pr-10">
              <span>{work.client}</span>
              <span aria-hidden="true">·</span>
              <span className="text-light-on-surface-variant">{work.period}</span>
            </div>

            <h3
              id="project-modal-title"
              className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface"
            >
              {work.title}
            </h3>

            <div className="grid grid-cols-3 gap-4 py-4 border-y border-light-outline-variant">
              {work.metrics.map((metric) => (
                <div key={metric.label} className="flex flex-col gap-0.5">
                  <span className="font-headline text-title-lg text-light-primary tabular-nums">
                    {metric.value}
                  </span>
                  <span className="font-body text-label-sm text-light-on-surface-variant">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>

            <p className="font-body text-body-md text-light-on-surface text-pretty">
              {work.summary}
            </p>

            <ul className="flex flex-col gap-2 text-body-md text-light-on-surface-variant">
              {work.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2">
                  <span className="text-light-primary font-semibold" aria-hidden="true">
                    ·
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Projeto anterior"
                className="inline-flex items-center gap-1 px-3 py-2 rounded-md border border-light-outline-variant text-label-sm text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Anterior</span>
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Próximo projeto"
                className="inline-flex items-center gap-1 px-3 py-2 rounded-md border border-light-outline-variant text-label-sm text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change"
              >
                <span>Próximo</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <a
              href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                `Olá Leandro, vi o projeto "${work.title}" no teu portfólio e gostaria de conversar.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Falar sobre projeto
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
