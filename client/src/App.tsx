import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import { PublicLayout } from './layouts/PublicLayout';
import { AuthLayout } from './layouts/AuthLayout';
import { AppLayout } from './layouts/AppLayout';
import { AdminLayout } from './layouts/AdminLayout';

// Public Pages
import { Landing } from './pages/public/Landing';
import { HowItWorks } from './pages/public/HowItWorks';
import { About } from './pages/public/About';
import { Skills } from './pages/public/Skills';
import { Terms } from './pages/public/Terms';
import { Privacy } from './pages/public/Privacy';

// Auth Pages
import { Login } from './pages/auth/Login';
import { Register } from './pages/auth/Register';
import { ForgotPassword } from './pages/auth/ForgotPassword';
import { ResetPassword } from './pages/auth/ResetPassword';
import { VerifyEmail } from './pages/auth/VerifyEmail';

// App Pages
import { Dashboard } from './pages/app/Dashboard';
import { Discover } from './pages/app/Discover';
import { Matches } from './pages/app/Matches';
import { Profile } from './pages/app/Profile';
import { ProfileEdit } from './pages/app/ProfileEdit';
import { Proposals } from './pages/app/Proposals';
import { Agreements } from './pages/app/Agreements';
import { AgreementDetail } from './pages/app/AgreementDetail';
import { Sessions } from './pages/app/Sessions';
import { Calendar } from './pages/app/Calendar';
import { Lectures } from './pages/app/Lectures';
import { LectureDetail } from './pages/app/LectureDetail';
import { Resources } from './pages/app/Resources';
import { Messages } from './pages/app/Messages';
import { Notifications } from './pages/app/Notifications';
import { Settings } from './pages/app/settings/Settings';
import { Integrations } from './pages/app/settings/Integrations';
import { Availability } from './pages/app/settings/Availability';

// Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminUsers } from './pages/admin/AdminUsers';
import { AdminSkills } from './pages/admin/AdminSkills';
import { AdminReports } from './pages/admin/AdminReports';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* ── Public Routes ────────────────────────────────────────── */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
        </Route>

        {/* ── Auth Routes ──────────────────────────────────────────── */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/verify-email/:token" element={<VerifyEmail />} />
        </Route>

        {/* ── Authenticated App Routes ─────────────────────────────── */}
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/matches" element={<Matches />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/profile/:id" element={<Profile />} />
          <Route path="/profile/edit" element={<ProfileEdit />} />
          <Route path="/proposals" element={<Proposals />} />
          <Route path="/agreements" element={<Agreements />} />
          <Route path="/agreements/:id" element={<AgreementDetail />} />
          <Route path="/sessions" element={<Sessions />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/lectures" element={<Lectures />} />
          <Route path="/lectures/:id" element={<LectureDetail />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/settings/integrations" element={<Integrations />} />
          <Route path="/settings/availability" element={<Availability />} />
        </Route>

        {/* ── Protected Admin Routes ───────────────────────────────── */}
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/skills" element={<AdminSkills />} />
          <Route path="/admin/reports" element={<AdminReports />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
