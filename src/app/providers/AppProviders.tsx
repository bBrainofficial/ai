import type { ReactNode } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ErrorBoundary } from '../../components/ui/ErrorBoundary';
import { ToastContainer } from '../../components/ui/ToastContainer';

export const AppProviders = ({ children }: { children: ReactNode }): JSX.Element => (
  <ErrorBoundary>
    <BrowserRouter>
      {children}
      <ToastContainer />
    </BrowserRouter>
  </ErrorBoundary>
);
