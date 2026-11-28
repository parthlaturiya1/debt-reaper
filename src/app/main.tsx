import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../ui/styles/fonts.css';
import '../ui/styles/tokens.css';
import '../ui/styles/app.css';
import { App } from './App';

const q = new URLSearchParams(window.location.search);
createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <App intro={!q.has('nointro')} autoTour={q.get('tour') === '1'} />
  </StrictMode>,
);
