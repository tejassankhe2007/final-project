import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { AppShell } from '@/components/layout/AppShell';
import { LoadingState } from '@/components/ui/StateFeedback';
import { HomePage } from '@/pages/HomePage';
import { Navigate } from 'react-router-dom';

const BoothPage = lazy(() => import('@/pages/BoothPage'));
const ImmersionPage = lazy(() => import('@/pages/ImmersionPage'));
const MatchmakerPage = lazy(() => import('@/pages/MatchmakerPage'));
const StreakPage = lazy(() => import('@/pages/StreakPage'));
const GalleryPage = lazy(() => import('@/pages/GalleryPage'));
const AnnouncementsPage = lazy(() => import('@/pages/AnnouncementsPage'));
const CommitteePage = lazy(() => import('@/pages/CommitteePage'));
const CommitteeBenefitsPage = lazy(() => import('@/pages/CommitteeBenefitsPage'));
const StartupPage = lazy(() => import('@/pages/StartupPage'));
const NutrientsPage = lazy(() => import('@/pages/NutrientsPage'));
const ImpactPage = lazy(() => import('@/pages/ImpactPage'));
const DashboardPage = lazy(() => import('@/pages/DashboardPage'));
const AdminPage = lazy(() => import('@/pages/AdminPage'));
const LoginPage = lazy(() => import('@/pages/LoginPage'));
const SignupPage = lazy(() => import('@/pages/SignupPage'));
const DesignSystemShowcase = lazy(() =>
  import('@/pages/DesignSystemShowcase').then(({ DesignSystemShowcase: page }) => ({ default: page }))
);

export const App: React.FC = () => (
  <ThemeProvider>
    <AuthProvider>
      <BrowserRouter>
        <AppShell>
          <Suspense
            fallback={
              <div className="mx-auto max-w-4xl px-4 py-16">
                <LoadingState />
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/booth" element={<BoothPage />} />
              <Route path="/immersion" element={<ImmersionPage />} />
              <Route path="/matchmaker" element={<MatchmakerPage />} />
              <Route path="/streak" element={<StreakPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/announcements" element={<AnnouncementsPage />} />
              <Route path="/committee" element={<CommitteePage />} />
              <Route path="/committee-benefits" element={<CommitteeBenefitsPage />} />
              <Route path="/startup" element={<StartupPage />} />
              <Route path="/nutrients" element={<NutrientsPage />} />
              <Route path="/impact" element={<ImpactPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/design-system" element={<DesignSystemShowcase />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </AppShell>
      </BrowserRouter>
    </AuthProvider>
  </ThemeProvider>
);

export default App;
