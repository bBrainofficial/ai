import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from '../../components/layout/AppLayout';
import { ProtectedRoute } from '../../features/auth/ProtectedRoute';

const LoginPage = lazy(() => import('../../features/auth/AuthPages').then((m) => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('../../features/auth/AuthPages').then((m) => ({ default: m.RegisterPage })));
const ResetPasswordPage = lazy(() => import('../../features/auth/AuthPages').then((m) => ({ default: m.ResetPasswordPage })));
const RestaurantsPage = lazy(() => import('../../features/restaurants/pages').then((m) => ({ default: m.RestaurantsPage })));
const OrdersPage = lazy(() => import('../../features/orders/pages').then((m) => ({ default: m.OrdersPage })));
const AdminDashboardPage = lazy(() => import('../../features/admin/pages').then((m) => ({ default: m.AdminDashboardPage })));
const AdminRestaurantsPage = lazy(() => import('../../features/admin/pages').then((m) => ({ default: m.AdminRestaurantsPage })));
const AdminProductsPage = lazy(() => import('../../features/admin/pages').then((m) => ({ default: m.AdminProductsPage })));
const AdminOrdersPage = lazy(() => import('../../features/admin/pages').then((m) => ({ default: m.AdminOrdersPage })));
const AdminUsersPage = lazy(() => import('../../features/admin/pages').then((m) => ({ default: m.AdminUsersPage })));
const PrivacyPage = lazy(() => import('../../features/marketing/pages').then((m) => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import('../../features/marketing/pages').then((m) => ({ default: m.TermsPage })));
const FaqPage = lazy(() => import('../../features/marketing/pages').then((m) => ({ default: m.FaqPage })));

export const AppRoutes = (): JSX.Element => (
  <Suspense fallback={<div className="p-6">Loading...</div>}>
    <Routes>
      <Route element={<AppLayout />} path="/">
        <Route element={<Navigate replace to="/restaurants" />} index />
        <Route element={<RestaurantsPage />} path="restaurants" />
        <Route
          element={
            <ProtectedRoute>
              <OrdersPage />
            </ProtectedRoute>
          }
          path="orders"
        />
        <Route
          element={
            <ProtectedRoute role="admin">
              <AdminDashboardPage />
            </ProtectedRoute>
          }
          path="admin"
        />
        <Route
          element={
            <ProtectedRoute role={['admin', 'staff']}>
              <AdminRestaurantsPage />
            </ProtectedRoute>
          }
          path="admin/restaurants"
        />
        <Route
          element={
            <ProtectedRoute role={['admin', 'staff']}>
              <AdminProductsPage />
            </ProtectedRoute>
          }
          path="admin/products"
        />
        <Route
          element={
            <ProtectedRoute role={['admin', 'staff']}>
              <AdminOrdersPage />
            </ProtectedRoute>
          }
          path="admin/orders"
        />
        <Route
          element={
            <ProtectedRoute role="admin">
              <AdminUsersPage />
            </ProtectedRoute>
          }
          path="admin/users"
        />
        <Route element={<PrivacyPage />} path="privacy" />
        <Route element={<TermsPage />} path="terms" />
        <Route element={<FaqPage />} path="faqs" />
      </Route>
      <Route element={<LoginPage />} path="/auth/login" />
      <Route element={<RegisterPage />} path="/auth/register" />
      <Route element={<ResetPasswordPage />} path="/auth/reset-password" />
    </Routes>
  </Suspense>
);
