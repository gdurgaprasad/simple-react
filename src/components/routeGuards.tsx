import { Navigate, Outlet } from 'react-router-dom';
import { authUtil } from '../utils/auth';
import { ROUTES } from '../utils/const';

export function ProtectedRoute() {
  const isAuth = authUtil.isAuthenticated();

  // If not logged in, redirect them immediately to the login page
  return isAuth ? <Outlet /> : <Navigate to={ROUTES.LOGIN} replace />;
}

export function PublicOnlyRoute() {
  const isAuth = authUtil.isAuthenticated();

  // If NOT logged in, let them see the login/register screen
  // If already logged in, send them straight back to the home page
  return !isAuth ? <Outlet /> : <Navigate to={ROUTES.HOME} replace />;
}