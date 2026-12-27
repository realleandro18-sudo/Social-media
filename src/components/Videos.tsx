import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { VIDEOS_LIST } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

interface YTPlayerInstance {
  pauseVideo?: () => void;
  destroy?: () => void;
}

interface YTStateChangeEvent {
  data: number;
}

interface YTGlobal {
  Player: new (
    element: HTMLIFrameElement,
    options: {
      events?: {
        onStateChange?: (event: YTStateChangeEvent) => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState?: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
  };
}

declare global {
  interface Window {
    YT?: YTGlobal;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const YT_ENDED = 0;
const YT_PLAYING = 1;
const YT_PAUSED = 2;
const YT_BUFFERING = 3;

const AUTO_SCROLL_SPEED_PX_PER_SEC = 75;
const END_PAUSE_MS = 700;
const USER_RESUME_DELAY_MS = 1500;

let ytApiPromise: Promise<YTGlobal> | null = null;

function loadYouTubeIframeAPI(): Promise<YTGlobal> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Window unavailable'));
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) {
    return ytApiPromise;
  }

  ytApiPromise = new Promise<YTGlobal>((resolve) => {
    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof previousReady === 'function') {
        previousReady();
      }
      if (window.YT) {
        resolve(window.YT);
      }
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

export function Videos() {
  const channel = VIDEOS_LIST[0];
  const trackRef = useRef<HTMLDivElement | null>(null);
  const iframeRefs = useRef<Record<string, HTMLIFrameElement | null>>({});
  const playersRef = useRef<Record<string, YTPlayerInstance>>({});
  const activeVideoRef = useRef<string | null>(null);
  const mountedRef = useRef(true);
  const [hasActiveVideo, setHasActiveVideo] = useState(false);

  const embedOrigin = useMemo(() => {
    if (typeof window === 'undefined') return '';
    return window.location.origin;
  }, []);

  // Connect YouTube IFrame API when section nears the viewport to detect play/pause/end
  useEffect(() => {
    mountedRef.current = true;
    const track = trackRef.current;
    if (!track) return;

    let apiStarted = false;

    const initPlayers = () => {
      if (apiStarted) return;
      apiStarted = true;

      loadYouTubeIframeAPI()
        .then((YT) => {
          if (!mountedRef.current) return;

          VIDEOS_LIST.forEach((video) => {
            const iframe = iframeRefs.current[video.id];
            if (!iframe || playersRef.current[video.id]) return;

            playersRef.current[video.id] = new YT.Player(iframe, {
              events: {
                onStateChange: (event) => {
                  if (!mountedRef.current) return;
                  const state = event.data;

                  if (state === YT_PLAYING || state === YT_BUFFERING) {
                    // Pause any other playing video so audio never overlaps
                    if (activeVideoRef.current && activeVideoRef.current !== video.id) {
                      playersRef.current[activeVideoRef.current]?.pauseVideo?.();
                    }
                    activeVideoRef.current = video.id;
                    setHasActiveVideo(true);
                  } else if (state === YT_ENDED) {
                    if (activeVideoRef.current === video.id) {
                      activeVideoRef.current = null;
                      setHasActiveVideo(false);
                    }
                  } else if (state === YT_PAUSED) {
                    // Keep auto-scroll paused while the user paused this video;
                    // user can swipe freely at any time to browse the next video.
                    if (activeVideoRef.current === video.id) {
                      setHasActiveVideo(true);
                    }
                  }
                },
              },
            });
          });
        })
        .catch(() => {
          // Fallback: native iframes remain fully interactive without auto-pause detection
        });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          initPlayers();
          observer.disconnect();
        }
      },
      { rootMargin: '600px' }
    );

    observer.observe(track);

    return () => {
      mountedRef.current = false;
      observer.disconnect();
    };
  }, []);

  // Smooth native horizontal auto-scroll on mobile that allows touch swiping anytime
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let pos = track.scrollLeft;
    let direction: 1 | -1 = 1;
    let lastTime = performance.now();
    let endPauseUntil = 0;
    let userCooldownUntil = 0;
    let isTouching = false;
    let isProgrammaticScroll = false;
    let rafId = 0;

    const markUserInteraction = () => {
      pos = track.scrollLeft;
      userCooldownUntil = performance.now() + USER_RESUME_DELAY_MS;
    };

    const handlePointerDown = () => {
      isTouching = true;
      markUserInteraction();
    };

    const handlePointerUp = () => {
      isTouching = false;
      markUserInteraction();
    };

    const handleScroll = () => {
      if (isProgrammaticScroll) return;
      pos = track.scrollLeft;
      userCooldownUntil = performance.now() + USER_RESUME_DELAY_MS;
    };

    track.addEventListener('touchstart', handlePointerDown, { passive: true });
    track.addEventListener('touchend', handlePointerUp, { passive: true });
    track.addEventListener('touchcancel', handlePointerUp, { passive: true });
    track.addEventListener('pointerdown', handlePointerDown, { passive: true });
    track.addEventListener('pointerup', handlePointerUp, { passive: true });
    track.addEventListener('pointercancel', handlePointerUp, { passive: true });
    track.addEventListener('scroll', handleScroll, { passive: true });

    const step = (now: number) => {
      const dt = Math.min(64, now - lastTime) / 1000;
      lastTime = now;

      const isMobile = window.innerWidth < 768;
      const maxScroll = track.scrollWidth - track.clientWidth;

      if (
        isMobile &&
        maxScroll > 4 &&
        !reducedMotionQuery.matches &&
        !hasActiveVideo &&
        !isTouching &&
        now >= userCooldownUntil &&
        now >= endPauseUntil
      ) {
        pos += direction * AUTO_SCROLL_SPEED_PX_PER_SEC * dt;

        if (pos >= maxScroll) {
          pos = maxScroll;
          direction = -1;
          endPauseUntil = now + END_PAUSE_MS;
        } else if (pos <= 0) {
          pos = 0;
          direction = 1;
          endPauseUntil = now + END_PAUSE_MS;
        }

        isProgrammaticScroll = true;
        track.scrollLeft = pos;
        isProgrammaticScroll = false;
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      track.removeEventListener('touchstart', handlePointerDown);
      track.removeEventListener('touchend', handlePointerUp);
      track.removeEventListener('touchcancel', handlePointerUp);
      track.removeEventListener('pointerdown', handlePointerDown);
      track.removeEventListener('pointerup', handlePointerUp);
      track.removeEventListener('pointercancel', handlePointerUp);
      track.removeEventListener('scroll', handleScroll);
    };
  }, [hasActiveVideo]);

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
              DESLIZE PARA VER MAIS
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

      {/* Single responsive container: swipeable auto-scrolling strip on mobile, 3-column grid on desktop */}
      <ScrollReveal
        delayClass="delay-75"
        wrapperClassName="md:max-w-6xl md:mx-auto md:px-page-margin"
        className="w-full"
      >
        <div
          ref={trackRef}
          id="videos-track"
          className="flex overflow-x-auto no-scrollbar gap-gutter-md px-4 pb-2 md:grid md:grid-cols-3 md:gap-gutter-lg lg:gap-gutter-xl md:overflow-visible md:px-0 md:pb-0 items-stretch"
        >
          {VIDEOS_LIST.map((video) => {
            const originParam = embedOrigin
              ? `&origin=${encodeURIComponent(embedOrigin)}`
              : '';
            const embedSrc = `https://www.youtube.com/embed/${video.youtubeId}?enablejsapi=1&playsinline=1&rel=0&modestbranding=1${originParam}`;

            return (
              <article
                key={video.id}
                className={`w-[264px] shrink-0 md:w-auto md:shrink min-w-0 h-full bg-light-surface-container-lowest ${
                  video.highlighted
                    ? 'border-2 border-light-secondary-container'
                    : 'border border-light-outline-variant'
                } rounded-xl overflow-hidden flex flex-col shadow-sm`}
              >
                <div className="w-full aspect-[9/16] bg-light-inverse-surface overflow-hidden shrink-0">
                  <iframe
                    ref={(el) => {
                      iframeRefs.current[video.id] = el;
                    }}
                    src={embedSrc}
                    title={video.title}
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
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
}
