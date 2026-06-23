import { RouterProvider, Navigate, createHashRouter } from 'react-router-dom';
import { PublicLayout } from './layouts/publicLayout';
import { PrivateLayout } from './layouts/privateLayout';
import { Login, Register } from './pages/public';
import { Home, InquireClientApi,InquireComplianceRejectCode, InquireComplianceTracking, InquireFilesReceived, InquireSecurityProfile, EarlyWarningChangeRequest } from './pages/private';
import {ProtectedRoute, PublicOnlyRoute} from './components/routeGuards'
import { ROUTES } from './utils/const';
import "./App.css";

const router = createHashRouter([
  // Redirect root URL to home
  {
    path: "/",
    element: <Navigate to={ROUTES.HOME.slice(1)} replace />,
  },

  {
    element: <PublicOnlyRoute />,
    children: [
      {
        path: "/public",
        element: <PublicLayout />,
        children: [
          { path: "login", element: <Login /> },
          { path: "register", element: <Register /> },
        ],
      },
    ],
  },

  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <PrivateLayout />,
        children: [
          { path: ROUTES.HOME.slice(1), element: <Home /> },
          { path: ROUTES.EARLY_WARNING_CHANGE_REQUEST.slice(1), element: <EarlyWarningChangeRequest /> },
          { path: ROUTES.INQUIRE_CLIENT_API.slice(1), element: <InquireClientApi /> },
          { path: ROUTES.INQUIRE_COMPLIANCE_REJECT_CODE.slice(1), element: <InquireComplianceRejectCode /> },
          { path: ROUTES.INQUIRE_COMPLIANCE_TRACKING.slice(1), element: <InquireComplianceTracking /> },
          { path: ROUTES.INQUIRE_FILES_RECEIVED.slice(1), element: <InquireFilesReceived /> },
          { path: ROUTES.INQUIRE_SECURITY_PROFILE.slice(1), element: <InquireSecurityProfile /> },
        ],
      },
    ],
  },

  {
    path: "*",
    element: (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h2>404 Page Not Found</h2>
      </div>
    ),
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App
