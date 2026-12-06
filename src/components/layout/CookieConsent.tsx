import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getPageMetadata } from '../../data/pageMetadata';

type Choice = 'accepted' | 'refused';
type PageView = { url: string; title: string; referrer: string };

declare global {
  interface Window {
    umami?: { track: (page: PageView) => Promise<unknown> | undefined };
  }
}

const preferenceName = '__Host-futsal_drancy_consent';
const localPreferenceName = 'futsal_drancy_consent';
const preferenceAge = 60 * 60 * 24 * 180;
const websiteId = import.meta.env.VITE_UMAMI_WEBSITE_ID?.trim();

function isChoice(value: unknown): value is Choice {
  return value === 'accepted' || value === 'refused';
}

function readChoice(): Choice | undefined {
  if (window.location.protocol === 'https:') {
    const value = document.cookie.split('; ').find(cookie => cookie.startsWith(`${preferenceName}=`))?.split('=')[1];
    return isChoice(value) ? value : undefined;
  }
  try {
    const stored = JSON.parse(localStorage.getItem(localPreferenceName) ?? 'null');
    if (stored?.expires > Date.now() && isChoice(stored.value)) return stored.value;
  } catch {
    // The preference remains available for the current tab if storage is blocked.
  }
}

function saveChoice(value: Choice) {
  if (window.location.protocol === 'https:') {
    document.cookie = `${preferenceName}=${value}; Max-Age=${preferenceAge}; SameSite=Lax; Secure; Path=/`;
    return;
  }
  try {
    localStorage.setItem(localPreferenceName, JSON.stringify({
      value,
      expires: Date.now() + preferenceAge * 1000,
    }));
  } catch {
    // Continue using the current tab's in-memory preference.
  }
}

export default function CookieConsent({ settingsOpen, closeSettings }: {
  settingsOpen: boolean;
  closeSettings: () => void;
}) {
  const [choice, setChoice] = useState(readChoice);
  const { pathname } = useLocation();
  const trackedUrl = useRef<string>(undefined);
  const title = useRef<HTMLHeadingElement>(null);
  const trigger = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!settingsOpen) return;
    trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    title.current?.focus();
  }, [settingsOpen]);

  useEffect(() => {
    if (choice !== 'accepted') {
      trackedUrl.current = undefined;
      return;
    }
    const { url, title } = getPageMetadata(pathname);
    if (!websiteId || !url || trackedUrl.current === url) return;
    const track = () => {
      if (!window.umami || trackedUrl.current === url) return;
      const previous = trackedUrl.current;
      trackedUrl.current = url;
      void window.umami.track({ url: new URL(url).pathname, title, referrer: previous ?? '' })?.catch(() => {});
    };
    if (window.umami) {
      track();
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://cloud.umami.is/script.js';
    script.async = true;
    script.dataset.websiteId = websiteId;
    script.dataset.autoTrack = 'false';
    script.dataset.fetchCredentials = 'omit';
    script.dataset.doNotTrack = 'true';
    script.addEventListener('load', track);
    document.head.append(script);
    return () => {
      script.removeEventListener('load', track);
      script.remove();
    };
  }, [choice, pathname]);

  function dismissSettings() {
    closeSettings();
    trigger.current?.focus();
  }

  function choose(value: Choice) {
    saveChoice(value);
    setChoice(value);
    dismissSettings();
  }

  if (choice && !settingsOpen) return null;

  return (
    <aside aria-labelledby="cookie-title"
      className="fixed inset-x-2.5 bottom-[max(0.625rem,env(safe-area-inset-bottom))] z-[10000] max-h-[60dvh] overflow-y-auto rounded-xl border border-slate-400/40 bg-navy-dark px-4 py-3.5 shadow-lg shadow-black/25 sm:left-5 sm:right-auto sm:w-[25rem]"
      onKeyDown={event => {
        if (settingsOpen && event.key === 'Escape') {
          event.preventDefault();
          dismissSettings();
        }
      }}>
      <div className="flex items-start justify-between gap-3">
        <h2 id="cookie-title" ref={title} tabIndex={-1}
          className="font-sans text-sm font-bold normal-case tracking-normal leading-normal">
          {settingsOpen ? 'Préférences cookies' : 'Cookies'}
        </h2>
        {settingsOpen && (
          <button type="button" className="-my-1 min-h-7 text-xs text-gray-200 underline underline-offset-2"
            onClick={dismissSettings}>Fermer</button>
        )}
      </div>
      <p className="mt-1 text-[13px] leading-snug text-gray-200">
        {websiteId
          ? 'Avec votre accord, Umami mesure la fréquentation du site.'
          : 'Votre choix sera utilisé si la mesure d’audience est activée.'}{' '}
        <Link to="/confidentialite" className="whitespace-nowrap text-accent underline underline-offset-2"
          onClick={closeSettings}>Confidentialité</Link>
      </p>
      <div className="mt-2.5 grid grid-cols-2 gap-2 sm:flex">
        <button type="button" className="consent-choice" onClick={() => choose('refused')}>Refuser</button>
        <button type="button" className="consent-choice" onClick={() => choose('accepted')}>Accepter</button>
      </div>
    </aside>
  );
}
