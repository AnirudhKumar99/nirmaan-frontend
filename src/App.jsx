import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthProvider';
import { StatsProvider } from './context/StatsProvider';
import { useAuth } from './hooks/useAuth';
import AppLayout from './components/layout/AppLayout';
import BusinessAffiliatesPage from './pages/BusinessAffiliatesPage';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import ProjectDetailsPage from './pages/ProjectDetailsPage';

function AppRoutes() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/affiliates" element={<BusinessAffiliatesPage />} />
        <Route path="/project/:id" element={<ProjectDetailsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <StatsProvider>
          <AppRoutes />
        </StatsProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
