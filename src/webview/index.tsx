import { createRoot } from 'react-dom/client';
import { App } from './App';

const root = createRoot(document.getElementById('root')!);

let packages: any[] = [];

function renderApp() {
  root.render(<App packages={packages} />);
}

window.addEventListener('message', (event: MessageEvent) => {
  const message = event.data;
  if (message.type === 'dependencies') {
    packages = message.payload;
    renderApp();
  }
});

renderApp();
