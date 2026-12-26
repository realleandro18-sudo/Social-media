import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { WHATSAPP_URL, type WorkItem } from '../data/portfolioData';
import { downloadImage } from '../utils/downloadImage';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  work: WorkItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.5;

export function ProjectModal({ work, onClose, onPrev, onNext }: ProjectModalProps) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [downloadState, setDownloadState] = useState<'idle' | 'loading' | 'done'>('idle');
  const dragStartRef = useRef<{ x: number; y: number; originX: number; originY: number } | null>(
    null
  );
  const downloadTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setDownloadState('idle');
    if (downloadTimerRef.current !== null) {
      window.clearTimeout(downloadTimerRef.current);
      downloadTimerRef.current = null;
    }
  }, [work?.id]);

  useEffect(() => {
    return () => {
      if (downloadTimerRef.current !== null) {
        window.clearTimeout(downloadTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!work) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
      if (event.key === '+' || event.key === '=') {
        setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(1))));
      }
      if (event.key === '-') {
        setZoom((z) => {
          const next = Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(1)));
          if (next === 1) setPan({ x: 0, y: 0 });
          return next;
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [work, onClose, onPrev, onNext]);

  if (!work) return null;

  const handleZoomIn = () => {
    setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(1))));
  };

  const handleZoomOut = () => {
    setZoom((z) => {
      const next = Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(1)));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const handleResetZoom = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleToggleZoom = () => {
    if (zoom > 1) {
      handleResetZoom();
    } else {
      setZoom(2);
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStartRef.current = {
      x: event.clientX,
      y: event.clientY,
      originX: pan.x,
      originY: pan.y,
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current || zoom <= 1) return;
    const dx = event.clientX - dragStartRef.current.x;
    const dy = event.clientY - dragStartRef.current.y;
    setPan({
      x: dragStartRef.current.originX + dx,
      y: dragStartRef.current.originY + dy,
    });
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartRef.current) {
      try {
        event.currentTarget.releasePointerCapture(event.pointerId);
      } catch {
        // Ignore if pointer capture was already released
      }
      dragStartRef.current = null;
    }
  };

  const handleDownload = async () => {
    if (downloadState === 'loading') return;
    if (downloadTimerRef.current !== null) {
      window.clearTimeout(downloadTimerRef.current);
      downloadTimerRef.current = null;
    }
    setDownloadState('loading');
    const safeSlug = work.id.replace(/[^a-z0-9-_]/gi, '-').toLowerCase();
    await downloadImage(work.image, `leandro-real-${safeSlug}`);
    setDownloadState('done');
    downloadTimerRef.current = window.setTimeout(() => {
      setDownloadState((current) => (current === 'done' ? 'idle' : current));
      downloadTimerRef.current = null;
    }, 2000);
  };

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

        <div className="md:col-span-5 bg-light-surface-container-low p-6 flex flex-col items-center justify-center gap-4 border-b md:border-b-0 md:border-r border-light-outline-variant">
          <div
            onDoubleClick={handleToggleZoom}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`w-full max-w-[320px] aspect-[4/5] rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest ${
              zoom > 1 ? 'touch-none cursor-grab active:cursor-grabbing' : 'touch-auto cursor-zoom-in'
            }`}
            title={
              zoom > 1
                ? 'Arraste para mover ou clique duas vezes para repor'
                : 'Clique duas vezes para fazer zoom'
            }
          >
            <div
              className="w-full h-full transition-transform duration-150 ease-out"
              style={{
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                transformOrigin: 'center center',
              }}
            >
              <SafeImage
                src={work.image}
                alt={work.alt}
                className="w-full h-full object-contain pointer-events-auto"
                fallbackTitle={work.title}
                fallbackSubtitle={work.kicker}
              />
            </div>
          </div>

          <div className="w-full max-w-[320px] flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1 bg-light-surface-bright border border-light-outline-variant rounded-md p-1">
              <button
                type="button"
                onClick={handleZoomOut}
                disabled={zoom <= MIN_ZOOM}
                aria-label="Diminuir zoom"
                className="inline-flex items-center justify-center w-8 h-8 rounded text-light-on-surface hover:bg-light-surface-container-low disabled:opacity-40 disabled:pointer-events-none transition-colors duration-state-change"
              >
                <ZoomOut className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="px-1.5 font-body text-label-sm text-light-on-surface tabular-nums min-w-[44px] text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={handleZoomIn}
                disabled={zoom >= MAX_ZOOM}
                aria-label="Aumentar zoom"
                className="inline-flex items-center justify-center w-8 h-8 rounded text-light-on-surface hover:bg-light-surface-container-low disabled:opacity-40 disabled:pointer-events-none transition-colors duration-state-change"
              >
                <ZoomIn className="w-4 h-4" aria-hidden="true" />
              </button>
              {zoom > 1 && (
                <button
                  type="button"
                  onClick={handleResetZoom}
                  aria-label="Repor zoom"
                  title="Repor zoom"
                  className="inline-flex items-center justify-center w-8 h-8 rounded text-light-primary hover:bg-light-surface-container-low transition-colors duration-state-change"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleDownload}
              disabled={downloadState === 'loading'}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-light-primary text-light-on-primary font-body text-label-sm hover:bg-light-primary-container disabled:opacity-70 transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              {downloadState === 'done' ? (
                <>
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Descarregado</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{downloadState === 'loading' ? 'A baixar...' : 'Descarregar'}</span>
                </>
              )}
            </button>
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
