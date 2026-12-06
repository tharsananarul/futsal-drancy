import { lazy, Suspense, useEffect, useRef, useState, Component, type ReactNode } from 'react';

const BallScene = lazy(() => import('./BallScene'));

class BallFallback extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function ClubBall() {
  const host = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const desktop = matchMedia('(min-width: 64rem) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let visible = false;
    const sync = () => setEnabled(visible && desktop.matches);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    if (host.current) observer.observe(host.current);
    desktop.addEventListener('change', sync);
    return () => { observer.disconnect(); desktop.removeEventListener('change', sync); };
  }, []);
  return <div ref={host} className="club-ball" aria-hidden="true">
    <span>⚽</span>
    {enabled && <BallFallback><Suspense fallback={null}><BallScene /></Suspense></BallFallback>}
  </div>;
}
