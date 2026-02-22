import { useEffect } from 'react';
import { AppProviders } from './providers/AppProviders';
import { AppRoutes } from './routes/AppRoutes';
import { useAuthStore } from '../features/auth/store';

export const App = (): JSX.Element => {
  const loadProfile = useAuthStore((state) => state.loadProfile);

  useEffect(() => {
    void loadProfile();
  }, [loadProfile]);

  return (
    <AppProviders>
      <AppRoutes />
    </AppProviders>
  );
};
