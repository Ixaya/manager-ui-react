import { useEffect, useState, type ReactNode } from 'react';
import { Foundations } from './pages/Foundations';
import { Forms } from './pages/Forms';
import { Manager } from './pages/Manager';
import { Parity } from './pages/Parity';
import { Substrate } from './pages/Substrate';

type Route = 'substrate' | 'manager' | 'forms' | 'foundations' | 'parity';

const ROUTES: Array<{ id: Route; label: string }> = [
  { id: 'substrate', label: 'Substrate' },
  { id: 'manager', label: 'Manager' },
  { id: 'forms', label: 'The form' },
  { id: 'foundations', label: 'Foundations' },
  { id: 'parity', label: 'Parity' },
];

const routeOf = (hash: string): Route => {
  const name = hash.replace(/^#\/?/, '');
  return (ROUTES.find((route) => route.id === name)?.id ?? 'substrate') as Route;
};

export function App({ initialTheme }: { initialTheme: 'light' | 'dark' }): ReactNode {
  const embed = new URLSearchParams(window.location.search).get('embed');
  const [route, setRoute] = useState<Route>(() => routeOf(embed ? `#/${embed}` : window.location.hash));
  const [theme, setTheme] = useState<'light' | 'dark'>(initialTheme);

  useEffect(() => {
    const onHash = (): void => setRoute(routeOf(window.location.hash));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const page =
    route === 'manager' ? (
      <Manager />
    ) : route === 'forms' ? (
      <Forms />
    ) : route === 'foundations' ? (
      <Foundations />
    ) : route === 'parity' ? (
      <Parity />
    ) : (
      <Substrate />
    );

  if (embed) return <div className="shell">{page}</div>;

  return (
    <div className="shell">
      <header className="masthead">
        <h1 className="masthead__title">Manager UI · React</h1>
        <p className="masthead__meta">@ixaya/manager-ui-react 0.1.0 — same API, same tokens, same CSS as the Vue package</p>
        <nav className="masthead__nav" aria-label="Sections">
          {ROUTES.map((item) => (
            <a
              key={item.id}
              className={`masthead__link${route === item.id ? ' masthead__link--current' : ''}`}
              href={`#/${item.id}`}
              aria-current={route === item.id ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <button
          className="masthead__theme"
          type="button"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          aria-pressed={theme === 'dark'}
        >
          {theme === 'dark' ? 'Light theme' : 'Dark theme'}
        </button>
      </header>
      <main>{page}</main>
    </div>
  );
}
