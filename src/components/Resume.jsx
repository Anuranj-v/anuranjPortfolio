import { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Download, ExternalLink, RotateCcw, X } from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import profile from '../data/profile';
import './Resume.css';

pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

// Cache rendered PDF pages and in-flight promises so section, modal, and StrictMode share one render
const pdfPagesCache = new Map();
const pdfPromiseCache = new Map();

function getRenderedPdfPages(pdfUrl) {
  if (pdfPagesCache.has(pdfUrl)) {
    return Promise.resolve(pdfPagesCache.get(pdfUrl));
  }
  if (pdfPromiseCache.has(pdfUrl)) {
    return pdfPromiseCache.get(pdfUrl);
  }

  const promise = (async () => {
    const loadingTask = pdfjsLib.getDocument(pdfUrl);
    const pdf = await loadingTask.promise;
    const rendered = [];

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum += 1) {
      const page = await pdf.getPage(pageNum);
      const viewport = page.getViewport({ scale: 2.4 });
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      canvas.width = viewport.width;
      canvas.height = viewport.height;

      await page.render({ canvasContext: context, viewport }).promise;
      rendered.push({
        pageNum,
        src: canvas.toDataURL('image/png'),
      });
    }

    pdfPagesCache.set(pdfUrl, rendered);
    pdfPromiseCache.delete(pdfUrl);
    return rendered;
  })().catch((err) => {
    pdfPromiseCache.delete(pdfUrl);
    throw err;
  });

  pdfPromiseCache.set(pdfUrl, promise);
  return promise;
}

// 16 deterministic 3D paper fragments (4x4 grid) matching the card layout
const FRAGMENTS = Array.from({ length: 16 }, (_, i) => {
  const row = Math.floor(i / 4);
  const col = i % 4;
  const cx = col - 1.5;
  const cy = row - 1.5;

  const tx = Math.round(cx * 115 + ((i % 3) - 1) * 28);
  const ty = Math.round(cy * 125 + (((i * 7) % 5) - 2) * 22);
  const tz = Math.round(90 + ((i * 53) % 160));
  const rx = Math.round((i % 2 === 0 ? 1 : -1) * (35 + ((i * 19) % 55)));
  const ry = Math.round((col < 2 ? -1 : 1) * (40 + ((i * 23) % 60)));
  const rz = Math.round(cx * 28 + ((i * 13) % 40) - 20);
  const delay = i * 25; // Staggered delays within 20-40ms step (0ms .. 375ms)

  return { id: i, row, col, tx, ty, tz, rx, ry, rz, delay };
});

// Stylized monochrome ink lines shown on the 3D white card face
const CARD_LINES = [
  { id: 'h1', top: 12, left: 24, width: 52, height: 8, variant: 'title' },
  { id: 'h2', top: 21, left: 32, width: 36, height: 3.5, variant: 'sub' },
  { id: 'r1', top: 29, left: 12, width: 76, height: 2, variant: 'rule' },
  { id: 's1', top: 35, left: 12, width: 28, height: 4.5, variant: 'heading' },
  { id: 'p1', top: 42, left: 12, width: 76, height: 3, variant: 'line' },
  { id: 'p2', top: 47, left: 12, width: 68, height: 3, variant: 'line' },
  { id: 's2', top: 55, left: 12, width: 24, height: 4.5, variant: 'heading' },
  { id: 'p3', top: 62, left: 12, width: 74, height: 3, variant: 'line' },
  { id: 'p4', top: 67, left: 12, width: 60, height: 3, variant: 'line' },
  { id: 's3', top: 75, left: 12, width: 32, height: 4.5, variant: 'heading' },
  { id: 'p5', top: 82, left: 12, width: 70, height: 3, variant: 'line' },
  { id: 'p6', top: 87, left: 12, width: 54, height: 3, variant: 'line' },
];

function usePdfPreview(pdfUrl) {
  const [pdfPages, setPdfPages] = useState(() => pdfPagesCache.get(pdfUrl) || []);
  const [pdfFailed, setPdfFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    if (pdfPagesCache.has(pdfUrl)) return undefined;

    getRenderedPdfPages(pdfUrl)
      .then((pages) => {
        if (!cancelled) {
          setPdfPages(pages);
          setPdfFailed(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setPdfFailed(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [pdfUrl]);

  return { pdfPages, pdfFailed };
}

function ResumeStage({
  pdfPages,
  pdfFailed,
  observeTargetRef = null,
  autoExplodeOnMount = false,
  onModalClose = null,
}) {
  // Phases: 'waiting' -> 'entering' (800ms) -> 'idle' (float) ->
  //         'exploding' (900ms) -> 'opening' (700ms) -> 'open' -> 'closing' (800ms) -> 'idle'
  const [phase, setPhase] = useState(() => (observeTargetRef ? 'waiting' : 'entering'));
  const timersRef = useRef([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn, ms) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  // Trigger entrance when observed section scrolls into view, or auto-open for CV modal
  useEffect(() => {
    if (autoExplodeOnMount) {
      schedule(() => {
        setPhase('exploding');
        schedule(() => setPhase('opening'), 900);
        schedule(() => setPhase('open'), 1600);
      }, 180);
      return;
    }

    const el = observeTargetRef?.current;
    if (!el) {
      schedule(() => setPhase('idle'), 800);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setPhase((current) => {
            if (current !== 'waiting') return current;
            schedule(() => setPhase('idle'), 800);
            return 'entering';
          });
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [observeTargetRef, autoExplodeOnMount, schedule]);

  const handleOpenCard = useCallback(() => {
    if (phase !== 'idle') return;

    clearTimers();
    setPhase('exploding'); // 900ms 3D paper fragment scatter

    schedule(() => {
      setPhase('opening'); // 700ms zoom-in + rotate-flat transition into actual PDF
    }, 900);

    schedule(() => {
      setPhase('open'); // Stationary readable resume PDF
    }, 1600);
  }, [phase, clearTimers, schedule]);

  const handleCloseDoc = useCallback(() => {
    if (phase !== 'open') return;

    clearTimers();
    setPhase('closing'); // 800ms reverse transition

    schedule(() => {
      if (onModalClose) {
        onModalClose();
      } else {
        setPhase('idle');
      }
    }, 800);
  }, [phase, clearTimers, schedule, onModalClose]);

  useEffect(() => {
    if (phase !== 'open') return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') handleCloseDoc();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, handleCloseDoc]);

  const showCard = phase === 'waiting' || phase === 'entering' || phase === 'idle';
  const showFragments = phase === 'exploding' || phase === 'opening' || phase === 'closing';
  const showDocument = phase === 'opening' || phase === 'open' || phase === 'closing';
  const isDocExpanded = phase === 'opening' || phase === 'open' || phase === 'closing';

  return (
    <div className={`resume-stage ${isDocExpanded ? 'resume-stage--doc-active' : ''}`}>
      {/* ── 3D Tilted White Resume-Paper Card ───────────────────── */}
      {showCard && (
        <div className={`resume-card-wrap resume-card-wrap--${phase}`}>
          <div className="resume-card__floor-shadow" aria-hidden="true" />

          <button
            type="button"
            className="resume-card"
            onClick={handleOpenCard}
            disabled={phase !== 'idle'}
            aria-label="Open my resume PDF"
          >
            <span className="resume-card__paper-edge" aria-hidden="true" />
            <span className="resume-card__corner" aria-hidden="true" />

            <div className="resume-card__lines" aria-hidden="true">
              {CARD_LINES.map((line) => (
                <span
                  key={line.id}
                  className={`resume-card__line resume-card__line--${line.variant}`}
                  style={{
                    top: `${line.top}%`,
                    left: `${line.left}%`,
                    width: `${line.width}%`,
                    height: `${line.height}px`,
                  }}
                />
              ))}
            </div>

            <span className="resume-card__cta">CLICK HERE</span>
          </button>
        </div>
      )}

      {/* ── 3D Scattered Paper Fragments Layer ──────────────────── */}
      {showFragments && (
        <div className={`resume-fragments resume-fragments--${phase}`} aria-hidden="true">
          {FRAGMENTS.map((frag) => (
            <div
              key={frag.id}
              className="resume-fragment"
              style={{
                '--col': frag.col,
                '--row': frag.row,
                '--tx': `${frag.tx}px`,
                '--ty': `${frag.ty}px`,
                '--tz': `${frag.tz}px`,
                '--rx': `${frag.rx}deg`,
                '--ry': `${frag.ry}deg`,
                '--rz': `${frag.rz}deg`,
                '--delay': `${frag.delay}ms`,
              }}
            >
              <div
                className="resume-fragment__content"
                style={{
                  transform: `translate(${-frag.col * 25}%, ${-frag.row * 25}%)`,
                }}
              >
                {CARD_LINES.map((line) => (
                  <span
                    key={line.id}
                    className={`resume-card__line resume-card__line--${line.variant}`}
                    style={{
                      top: `${line.top}%`,
                      left: `${line.left}%`,
                      width: `${line.width}%`,
                      height: `${line.height}px`,
                    }}
                  />
                ))}
                <span className="resume-card__cta resume-card__cta--static">CLICK HERE</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Full Readable Actual Resume PDF Preview ─────────────── */}
      {showDocument && (
        <div className={`resume-doc-view resume-doc-view--${phase}`}>
          <div className="resume-doc-view__bar">
            <button
              type="button"
              className="resume-doc-view__btn"
              onClick={handleCloseDoc}
              disabled={phase !== 'open'}
              aria-label={onModalClose ? 'Close resume preview' : 'Return to resume card'}
            >
              {onModalClose ? <X size={15} /> : <RotateCcw size={15} />}
              <span>{onModalClose ? 'Close' : 'Back to Card'}</span>
            </button>

            <div className="resume-doc-view__actions">
              <a
                href={profile.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="resume-doc-view__btn"
                aria-label="Open resume PDF in new tab"
              >
                <ExternalLink size={15} />
                <span>Open PDF</span>
              </a>

              <a
                href={profile.resumePath}
                download="Anuranj_V_Resume.pdf"
                className="resume-doc-view__btn resume-doc-view__btn--primary"
                aria-label="Download resume PDF"
              >
                <Download size={15} />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          <div className="resume-doc-sheet">
            {pdfPages.length > 0 ? (
              <div className="resume-doc-sheet__pages">
                {pdfPages.map((p) => (
                  <img
                    key={p.pageNum}
                    src={p.src}
                    alt={`Anuranj V Resume – Page ${p.pageNum}`}
                    className="resume-doc-sheet__img"
                  />
                ))}
              </div>
            ) : pdfFailed ? (
              <iframe
                src={`${profile.resumePath}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                title="Anuranj V – Resume PDF"
                className="resume-doc-sheet__iframe"
              />
            ) : (
              <div className="resume-doc-sheet__loading">Loading resume PDF...</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function ResumeCvModal({ isOpen, onClose }) {
  const { pdfPages, pdfFailed } = usePdfPreview(profile.resumePath);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="resume-cv-modal__backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Resume PDF Preview"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="resume-cv-modal__container">
        <ResumeStage
          pdfPages={pdfPages}
          pdfFailed={pdfFailed}
          autoExplodeOnMount
          onModalClose={onClose}
        />
      </div>
    </div>,
    document.body
  );
}

export default function Resume() {
  const sectionRef = useRef(null);
  const { pdfPages, pdfFailed } = usePdfPreview(profile.resumePath);

  return (
    <section
      id="resume"
      ref={sectionRef}
      className="section resume-section"
      aria-label="Resume section"
    >
      <div className="resume-section__bg-glow" aria-hidden="true" />

      <div className="container resume-section__inner">
        <div className="section-header resume-section__header">
          <span className="section-label">Curriculum Vitae</span>
          <h2 className="section-title">
            My <span className="text-gradient">resume</span>
          </h2>
          <p className="section-subtitle">
            Click the document card to open and view my full resume PDF.
          </p>
          <div className="section-divider" />
        </div>

        <ResumeStage
          pdfPages={pdfPages}
          pdfFailed={pdfFailed}
          observeTargetRef={sectionRef}
        />
      </div>
    </section>
  );
}
