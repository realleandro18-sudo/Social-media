import { ArrowUpRight } from 'lucide-react';
import { VIDEOS_LIST } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

const DELAYS = ['', 'delay-100', 'delay-200'] as const;

export function Videos() {
  const channel = VIDEOS_LIST[0];

  return (
    <section
      id="videos"
      className="bg-light-surface-container-low py-gutter-xl md:py-section border-b border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-page-margin flex flex-col gap-gutter-xl">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b-2 border-light-primary pb-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary uppercase">
              Vídeos
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Exemplos de edição dinâmica em formato vertical no YouTube Shorts.
            </p>
          </div>
          {channel && (
            <a
              href={channel.channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-body text-label-sm text-light-primary hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>Canal: {channel.channel}</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          )}
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-xl items-stretch">
          {VIDEOS_LIST.map((video, idx) => (
            <ScrollReveal
              key={video.id}
              delayClass={DELAYS[idx % DELAYS.length]}
              wrapperClassName="h-full"
              className="h-full"
            >
              <article
                className={`h-full bg-light-surface-container-lowest ${
                  video.highlighted
                    ? 'border-2 border-light-secondary-container'
                    : 'border border-light-outline-variant'
                } rounded-xl overflow-hidden flex flex-col shadow-sm`}
              >
                <div className="w-full max-w-full aspect-[9/16] bg-light-inverse-surface overflow-hidden shrink-0">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.youtubeId}?rel=0&modestbranding=1`}
                    title={video.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>
                <div className="flex-1 p-gutter-md bg-light-surface-container-lowest border-t border-light-outline-variant flex flex-col justify-between gap-gutter-sm">
                  <h3 className="font-title text-label-lg text-light-on-surface text-pretty">
                    {video.title}
                  </h3>
                  <div className="flex items-center justify-between gap-gutter-sm text-label-sm">
                    <span className="font-body text-light-on-surface-variant truncate">
                      {video.channel}
                    </span>
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Abrir ${video.title} no YouTube`}
                      className="inline-flex items-center gap-1 font-body text-light-primary hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      <span>YouTube</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
