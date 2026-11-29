import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BasicExample } from './BasicExample';
import './styles.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
   throw new Error('No se encontró el elemento root.');
}

createRoot(rootElement).render(
   <StrictMode>
      <main className="demo">
         <header className="demo-header">
            <p className="eyebrow">sortable-react-ts</p>
            <h1>Ejemplo de tarjetas</h1>
            <p>
               Arrastra las tarjetas para reordenarlas o enfoca una y usa{' '}
               <kbd>Alt</kbd> + <kbd>↑</kbd> / <kbd>↓</kbd>.
            </p>
         </header>
         <section aria-label="Tarjetas de ejemplo">
            <BasicExample />
         </section>
      </main>
   </StrictMode>,
);
