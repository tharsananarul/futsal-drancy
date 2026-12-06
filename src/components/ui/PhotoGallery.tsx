import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-react';

type Shot = {
  name: string;
  caption: string;
  position: string;
  photo: { src: string; alt: string; width: number; height: number };
};

export default function PhotoGallery({ shots }: { shots: Shot[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null;
  const current = shots[index ?? 0];

  useEffect(() => {
    const element = dialog.current;
    if (!open || !element) return;
    element.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      element.close();
      document.body.style.overflow = overflow;
    };
  }, [open]);

  function step(by: number) {
    setIndex(i => i === null ? null : (i + by + shots.length) % shots.length);
  }

  return (
    <>
      <div>
        {shots.map(({ name, photo, caption, position }, i) => (
          <figure key={name}>
            <button className="photo-open" onClick={() => setIndex(i)} aria-label={`Agrandir la photo des ${name} · ${caption}`}>
              <img {...photo} loading="lazy" decoding="async" style={{ objectPosition: position }} />
              <Maximize2 aria-hidden="true" />
            </button>
            <figcaption><strong>{name}</strong>{caption}</figcaption>
          </figure>
        ))}
      </div>
      <dialog ref={dialog} className="photo-viewer" aria-label="Photos des équipes" data-lenis-prevent=""
        onClose={() => setIndex(null)}
        onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}
        onKeyDown={e => {
          if (e.key === 'ArrowLeft') step(-1);
          if (e.key === 'ArrowRight') step(1);
        }}>
        {open && <div>
          <button className="viewer-close" aria-label="Fermer la galerie" onClick={() => dialog.current?.close()}><X /></button>
          <img key={current.photo.src} {...current.photo} className="viewer-image"
            onTouchStart={e => { const t = e.touches[0]; start.current = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null; }}
            onTouchEnd={e => {
              if (!start.current) return;
              const t = e.changedTouches[0];
              const dx = t.clientX - start.current.x;
              if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(t.clientY - start.current.y)) step(dx < 0 ? 1 : -1);
              start.current = null;
            }} />
          <div className="viewer-controls">
            <button aria-label="Photo précédente" onClick={() => step(-1)}><ArrowLeft /></button>
            <p aria-live="polite">{index + 1} / {shots.length} · {current.name}<br />{current.caption}</p>
            <button aria-label="Photo suivante" onClick={() => step(1)}><ArrowRight /></button>
          </div>
        </div>}
      </dialog>
    </>
  );
}
