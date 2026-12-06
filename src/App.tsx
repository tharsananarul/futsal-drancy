import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ScrollToTop from './components/utils/ScrollToTop';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import { getPageMetadata } from './data/pageMetadata';

const Histoire = lazy(() => import('./pages/Histoire'));
const Organigramme = lazy(() => import('./pages/Organigramme'));
const Team = lazy(() => import('./pages/Team'));
const Calendar = lazy(() => import('./pages/Calendar'));
const Registration = lazy(() => import('./pages/Registration'));
const Boutique = lazy(() => import('./pages/Boutique'));
const Contact = lazy(() => import('./pages/Contact'));
const News = lazy(() => import('./pages/News'));
const Legal = lazy(() => import('./pages/Legal'));

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

function restoreLegacyLink() {
  const { hash, pathname } = window.location;
  if ((pathname === base || pathname === `${base}/`) && /^#\/(?!\/)/.test(hash)) {
    const legacy = new URL(`${base}${hash.slice(1)}`, window.location.origin);
    if (legacy.origin === window.location.origin) {
      window.history.replaceState(window.history.state, '', legacy.href);
    }
  }
}

function PageMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, description, image, url } = getPageMetadata(pathname);
    document.title = title;
    function setMeta(kind: 'name' | 'property', key: string, content: string) {
      const existing = document.head.querySelector<HTMLMetaElement>(`meta[${kind}="${key}"]`);
      const tag = existing ?? document.createElement('meta');
      tag.setAttribute(kind, key);
      tag.content = content;
      if (!existing) document.head.append(tag);
    }
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:image', image);
    setMeta('property', 'og:url', url ?? '');

    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (url) {
      const tag = canonical ?? document.createElement('link');
      tag.rel = 'canonical';
      tag.href = url;
      if (!canonical) document.head.append(tag);
      document.head.querySelector('meta[name="robots"]')?.remove();
    } else {
      canonical?.remove();
      setMeta('name', 'robots', 'noindex');
    }
  }, [pathname]);

  return null;
}

function UnknownPage() {
  const path = useParams()['*'];
  if (path === 'index.html') return <Navigate to="/" replace />;
  return <NotFound />;
}

restoreLegacyLink();

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <PageMetadata />
      <ScrollToTop />
      <Layout>
        <Suspense fallback={<p className="section-container" role="status">Chargement…</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/histoire" element={<Histoire />} />
            <Route path="/organigramme" element={<Organigramme />} />
            <Route path="/club" element={<Navigate to="/histoire/" replace />} />
            <Route path="/news" element={<News />} />
            <Route path="/team" element={<Team />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/registration" element={<Registration />} />
            <Route path="/boutique" element={<Boutique />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/confidentialite" element={<Legal page="privacy" />} />
            <Route path="/conditions-generales" element={<Legal page="terms" />} />
            <Route path="*" element={<UnknownPage />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}
