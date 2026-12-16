import { useEffect, useMemo, useState, type ReactElement } from 'react';
import { MgrButton } from '@ixaya/manager-ui-react';
import { PAGES } from './sections';
import { ManagerPage } from './pages/Manager';
import { FoundationsPage } from './pages/Foundations';
import { FormsPage } from './pages/Forms';
import { StructurePage } from './pages/Structure';
import { FeedbackPage } from './pages/Feedback';
import { ComparePage } from './pages/Compare';
import { DocsPage } from './pages/Docs';
import { RegistrySummary } from './demo';

type Theme = 'light' | 'dark' | 'system';

const PAGES_BY_ID: Record<string, () => ReactElement> = {
  manager: ManagerPage,
  foundations: FoundationsPage,
  forms: FormsPage,
  structure: StructurePage,
  feedback: FeedbackPage,
  compare: ComparePage,
  docs: DocsPage,
};

/**
 * `?theme=dark|light` in the URL, applied before the first paint, so a link to the
 * dark gallery is reproducible and a capture is not a matter of luck. The same
 * rule the Vue gallery uses.
 */
function initialTheme(): Theme {
  try {
    const requested = new URLSearchParams(window.location.search).get('theme');
    if (requested === 'dark' || requested === 'light') return requested;
    const stored = localStorage.getItem('ixaya-theme');
    if (stored === 'dark' || stored === 'light') return stored;
  } catch {
    // A blocked localStorage should not break the page.
  }
  return 'system';
}

function parseHash(): { page: string; section: string | null } {
  const raw = window.location.hash.replace(/^#\/?/, '');
  const [page, section] = raw.split('/');
  return { page: page && page in PAGES_BY_ID ? page : 'manager', section: section ? decodeURIComponent(section) : null };
}

export function App() {
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const [route, setRoute] = useState(parseHash);

  const page = useMemo(() => PAGES.find((entry) => entry.id === route.page) ?? PAGES[0]!, [route.page]);
  const Page = PAGES_BY_ID[page.id] ?? ManagerPage;

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'system') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', theme);
    try {
      if (theme === 'system') localStorage.removeItem('ixaya-theme');
      else localStorage.setItem('ixaya-theme', theme);
    } catch {
      // ignore: a blocked localStorage is not a page error
    }
  }, [theme]);

  useEffect(() => {
    function onHash(): void {
      setRoute(parseHash());
    }
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const target = route.section ? document.getElementById(route.section) : null;
    if (target) target.scrollIntoView({ block: 'start' });
    else window.scrollTo({ top: 0 });
  }, [route.page, route.section]);

  return (
    <>
      <header className="masthead">
        <h1 className="masthead__brand">
          Ixaya Manager UI <span className="masthead__package">@ixaya/manager-ui-react 0.1.0</span>
        </h1>

        <nav className="masthead__nav" aria-label="Gallery">
          {PAGES.map((entry) => (
            <a
              key={entry.id}
              className="masthead__link"
              href={`#/${entry.id}`}
              aria-current={entry.id === page.id ? 'page' : undefined}
            >
              {entry.nav}
            </a>
          ))}
        </nav>

        <div className="masthead__theme" role="group" aria-label="Theme">
          {(['light', 'dark', 'system'] as const).map((entry) => (
            <MgrButton key={entry} size="sm" variant={theme === entry ? 'secondary' : 'ghost'} onClick={() => setTheme(entry)}>
              {entry}
            </MgrButton>
          ))}
        </div>
      </header>

      <main className="shell">
        <div className="page">
          <div>
            <h2 className="page__title">{page.title}</h2>
            <p className="page__lead">{page.lead}</p>
          </div>

          {page.id === 'manager' && <RegistrySummary />}

          <Page />
        </div>
      </main>

      <footer className="shell">
        <p className="demo__detail">
          Same API as <a href="https://manager-ui-vue.pages.dev/" target="_blank" rel="noreferrer noopener">@ixaya/manager-ui-vue</a>
          {' · '}
          <a href="https://manager.ixaya.org/manager-ui-react/" target="_blank" rel="noreferrer noopener">
            Documentation
          </a>
          {' · '}
          <a href="https://manager-design-tokens.pages.dev/" target="_blank" rel="noreferrer noopener">
            Design tokens
          </a>
          {' · '}
          MIT © Ixaya
        </p>
      </footer>
    </>
  );
}
