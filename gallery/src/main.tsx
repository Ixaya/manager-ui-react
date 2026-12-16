import { createRoot } from 'react-dom/client';
import '@ixaya/manager-design-tokens/css';
import '@ixaya/manager-ui-react/css';
import './gallery.css';
import { App } from './App';

const container = document.getElementById('app');
if (!container) throw new Error('gallery: no #app element');

createRoot(container).render(<App />);
