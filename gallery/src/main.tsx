import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@ixaya/manager-design-tokens/css';
import '../../src/styles/components.css';
import './gallery.css';
import { App } from './App';

/**
 * The theme is in the URL, decided before the first paint, so a dark screenshot or
 * a link to the dark gallery is reproducible: `?theme=dark`.
 */
const requested = new URLSearchParams(window.location.search).get('theme');
const theme = requested === 'dark' || requested === 'light' ? requested : 'light';
document.documentElement.dataset.theme = theme;

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <App initialTheme={theme} />
  </StrictMode>,
);
