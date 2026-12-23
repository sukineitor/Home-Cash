import {Suspense, lazy} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {ErrorBoundary} from './components/ErrorBoundary.tsx';
import './index.css';

const AppLoginPage = lazy(() => import('./components/AppLoginPage.tsx').then((m) => ({default: m.AppLoginPage})));
const isAppLogin = window.location.pathname.startsWith('/app-login');

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <Suspense fallback={null}>{isAppLogin ? <AppLoginPage /> : <App />}</Suspense>
  </ErrorBoundary>
);
