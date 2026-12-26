import { useState } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { VIDEOS_LIST, type VideoItem } from '../data/portfolioData';
import { SafeImage } from './SafeImage';
import { ScrollReveal } from './ScrollReveal';

const DELAYS = ['', 'delay-100', 'delay-200'] as const;

export function Videos() {
  const [playingMobileKey, setPlayingMobileKey] = useState<string | null>(null);
  const channel = VIDEOS_LIST[0];

  const renderMobileCard = (video: VideoItem, isDuplicate: boolean) => {
    const cardKey = `${isDuplicate ? 'dup' : 'main'}-${video.id}`;
    const isPlaying = playingMobileKey === cardKey;

    return (
      <article
        key={cardKey}
        aria-hidden={isDuplicate && !isPlaying ? true : undefined}
        className={`w-64 shrink-0 bg-light-surface-container-lowest ${
          video.highlighted
            ? 'border-2 border-light-secondary-container'
            : 'border border-light-outline-variant'
        } rounded-xl overflow-hidden flex flex-col shadow-sm`}
      >
        <div className="relative w-full aspect-[9/16] bg-light-inverse-surface overflow-hidden shrink-0">
          {isPlaying ? (
            <iframe
              src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="w-full h-full border-0"
            />
          ) : (
            <button
              type="button"
              tabIndex={isDuplicate ? -1 : 0}
              onClick={() => setPlayingMobileKey(cardKey)}
              aria-label={`Reproduzir vídeo ${video.title}`}
              className="group relative w-full h-full block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <SafeImage
                src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
                alt={isDuplicate ? '' : video.title}
                className="w-full h-full object-cover"
                fallbackTitle={video.title}
                fallbackSubtitle={video.channel}
                darkFallback
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-black/35 flex items-center justify-center transition-colors duration-state-change group-hover:bg-black/25"
              >
                <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-light-primary text-light-on-primary border-2 border-light-secondary-container shadow-md transition-transform duration-state-change group-hover:scale-105">
                  <Play className="w-6 h-6 ml-0.5 fill-current" />
                </span>
              </span>
            </button>
          )}
        </div>

        <div className="flex-1 p-gutter-md bg-light-surface-container-lowest border-t border-light-outline-variant flex flex-col justify-between gap-gutter-sm">
          <h3 className="font-title text-label-lg text-light-on-surface text-pretty">
            {video.title}
          </h3>
          <div className="flex items-center justify-between gap-gutter-sm text-label-sm">
            {isPlaying ? (
              <button
                type="button"
                onClick={() => setPlayingMobileKey(null)}
                className="inline-flex items-center gap-1 font-body text-light-primary hover:underline whitespace-nowrap shrink-0"
              >
                <X className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Fechar vídeo</span>
              </button>
            ) : (
              <span className="font-body text-light-on-surface-variant truncate">
                {video.channel}
              </span>
            )}
            <a
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isDuplicate && !isPlaying ? -1 : 0}
              aria-label={`Abrir ${video.title} no YouTube`}
              className="inline-flex items-center gap-1 font-body text-light-primary hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>YouTube</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section
      id="videos"
      className="bg-light-surface-container-low py-gutter-xl md:py-section border-b border-light-outline-variant overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-page-margin mb-gutter-xl">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b-2 border-light-primary pb-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary uppercase">
              Vídeos
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Exemplos de edição dinâmica em formato vertical no YouTube Shorts.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md">
            <span className="md:hidden font-body text-label-sm text-light-on-surface-variant">
              {playingMobileKey ? 'ROLAGEM PAUSADA' : 'TOQUE PARA REPRODUZIR'}
            </span>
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
          </div>
        </ScrollReveal>
      </div>

      {/* Mobile: continuous horizontal marquee that pauses when a video is playing */}
      <ScrollReveal
        delayClass="delay-100"
        wrapperClassName="md:hidden w-full overflow-hidden"
        className="w-full overflow-hidden py-1"
      >
        <div
          id="videos-track"
          className={`animate-videos-marquee gap-gutter-md px-4 ${
            playingMobileKey ? 'is-paused' : ''
          }`}
        >
          {VIDEOS_LIST.map((video) => renderMobileCard(video, false))}
          {VIDEOS_LIST.map((video) => renderMobileCard(video, true))}
        </div>
      </ScrollReveal>

      {/* Desktop & tablet: 3-column horizontal grid */}
      <div className="hidden md:block max-w-6xl mx-auto px-4 sm:px-page-margin">
        <div className="grid md:grid-cols-3 gap-gutter-lg lg:gap-gutter-xl items-stretch">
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
