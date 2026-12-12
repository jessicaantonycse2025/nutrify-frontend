import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import {
  AdminProtectedRoute,
  PublicOnlyRoute,
  UserProtectedRoute,
} from './components/ProtectedRoute';
import { PublicLayout } from './layouts/PublicLayout';
import { UserLayout } from './layouts/UserLayout';
import { AdminLayout } from './layouts/AdminLayout';

// Lazy-loaded Route Pages
const LandingPage = lazy(() =>
  import('./pages/public/LandingPage').then((m) => ({ default: m.LandingPage }))
);
const RegisterPage = lazy(() =>
  import('./pages/public/RegisterPage').then((m) => ({ default: m.RegisterPage }))
);
const LoginPage = lazy(() =>
  import('./pages/public/LoginPage').then((m) => ({ default: m.LoginPage }))
);
const AdminLoginPage = lazy(() =>
  import('./pages/public/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage }))
);

const UserDashboardPage = lazy(() =>
  import('./pages/user/UserDashboardPage').then((m) => ({ default: m.UserDashboardPage }))
);
const BrowseFoodsPage = lazy(() =>
  import('./pages/user/BrowseFoodsPage').then((m) => ({ default: m.BrowseFoodsPage }))
);
const FoodDetailsPage = lazy(() =>
  import('./pages/user/FoodDetailsPage').then((m) => ({ default: m.FoodDetailsPage }))
);
const FoodTrackingPage = lazy(() =>
  import('./pages/user/FoodTrackingPage').then((m) => ({ default: m.FoodTrackingPage }))
);
const FoodJournalPage = lazy(() =>
  import('./pages/user/FoodJournalPage').then((m) => ({ default: m.FoodJournalPage }))
);
const UserProfilePage = lazy(() =>
  import('./pages/user/UserProfilePage').then((m) => ({ default: m.UserProfilePage }))
);

const AdminDashboardPage = lazy(() =>
  import('./pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage }))
);
const ManageFoodsPage = lazy(() =>
  import('./pages/admin/ManageFoodsPage').then((m) => ({ default: m.ManageFoodsPage }))
);
const AddFoodPage = lazy(() =>
  import('./pages/admin/AddFoodPage').then((m) => ({ default: m.AddFoodPage }))
);

function RouteLoader() {
  return (
    <div
      style={{
        minHeight: '55vh',
        display: 'grid',
        placeItems: 'center',
        padding: 40,
      }}
    >
      <div className="spinner" style={{ width: 32, height: 32, color: 'var(--coral-500)' }} />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <BrowserRouter>
          <Suspense fallback={<RouteLoader />}>
            <Routes>
              {/* Public Layout */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<LandingPage />} />
                <Route
                  path="/register"
                  element={
                    <PublicOnlyRoute>
                      <RegisterPage />
                    </PublicOnlyRoute>
                  }
                />
                <Route
                  path="/login"
                  element={
                    <PublicOnlyRoute>
                      <LoginPage />
                    </PublicOnlyRoute>
                  }
                />
                <Route
                  path="/admin/login"
                  element={
                    <PublicOnlyRoute>
                      <AdminLoginPage />
                    </PublicOnlyRoute>
                  }
                />
              </Route>

              {/* User Protected Routes */}
              <Route element={<UserProtectedRoute />}>
                <Route element={<UserLayout />}>
                  <Route path="/dashboard" element={<UserDashboardPage />} />
                  <Route path="/foods" element={<BrowseFoodsPage />} />
                  <Route path="/foods/:name" element={<FoodDetailsPage />} />
                  <Route path="/track" element={<FoodTrackingPage />} />
                  <Route path="/journal" element={<FoodJournalPage />} />
                  <Route path="/profile" element={<UserProfilePage />} />
                </Route>
              </Route>

              {/* Admin Protected Routes */}
              <Route element={<AdminProtectedRoute />}>
                <Route element={<AdminLayout />}>
                  <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
                  <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
                  <Route path="/admin/foods" element={<ManageFoodsPage />} />
                  <Route path="/admin/foods/add" element={<AddFoodPage />} />
                </Route>
              </Route>

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </AuthProvider>
    </MotionConfig>
  );
}
