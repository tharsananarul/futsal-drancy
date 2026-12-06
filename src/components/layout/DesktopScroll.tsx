import { useEffect } from 'react';
import 'lenis/dist/lenis.css';

export default function DesktopScroll() {
  useEffect(() => {
    const desktop = matchMedia('(min-width: 64rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let disposed = false;
    let instance: import('lenis').default | undefined;
    async function sync() {
      if (!desktop.matches) {
        instance?.destroy();
        instance = undefined;
        return;
      }
      const { default: Lenis } = await import('lenis');
      if (disposed || !desktop.matches || instance) return;
      instance = new Lenis({
        autoRaf: true, lerp: 0.15, syncTouch: false,
        prevent: el => !!el.closest('[role="dialog"], .nav-panel'),
        virtualScroll: () => document.body.style.overflow !== 'hidden',
      });
    }
    void sync();
    desktop.addEventListener('change', sync);
    return () => { disposed = true; desktop.removeEventListener('change', sync); instance?.destroy(); };
  }, []);
  return null;
}
