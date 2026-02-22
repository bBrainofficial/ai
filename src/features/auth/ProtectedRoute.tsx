import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import type { UserRole } from '../../types/domain';
import { useAuthStore } from './store';

interface ProtectedRouteProps {
  children: ReactNode;
  role?: UserRole | UserRole[];
}

export const ProtectedRoute = ({ children, role }: ProtectedRouteProps): JSX.Element => {
  const { profile, loading, hasRole } = useAuthStore();

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  if (!profile) {
    return <Navigate to="/auth/login" replace />;
  }

  if (role && !hasRole(role)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};
