import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from '@/app/App';
// Шрифты хранятся в проекте, а не грузятся с Google Fonts: браузер клиента
// не обращается к сторонним серверам (см. docs/LEGAL.md).
import '@fontsource-variable/onest';
import '@fontsource/dela-gothic-one/cyrillic-400.css';
import '@fontsource/dela-gothic-one/latin-400.css';
import '@/styles/index.css';

const container = document.getElementById('root');
if (!container) throw new Error('Элемент #root не найден в index.html');

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
