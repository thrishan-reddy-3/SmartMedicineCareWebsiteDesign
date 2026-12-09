import { createBrowserRouter } from "react-router";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import OTPVerification from "./pages/OTPVerification";
import Dashboard from "./pages/Dashboard";
import MedicineManagement from "./pages/MedicineManagement";
import Calendar from "./pages/Calendar";
import Analytics from "./pages/Analytics";
import Inventory from "./pages/Inventory";
import PrescriptionScanner from "./pages/PrescriptionScanner";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";
import Caregivers from "./pages/Caregivers";
import ProtectedRoute from "./components/ProtectedRoute";
import AuthLayout from "./layouts/AuthLayout";
import AppLayout from "./layouts/AppLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      { path: "login", element: <Login /> },
      { path: "signup", element: <Signup /> },
      { path: "forgot-password", element: <ForgotPassword /> },
      { path: "otp-verification", element: <OTPVerification /> },
    ],
  },
  {
    path: "/app",
    element: <ProtectedRoute><AppLayout /></ProtectedRoute>,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "medicines", element: <MedicineManagement /> },
      { path: "calendar", element: <Calendar /> },
      { path: "analytics", element: <Analytics /> },
      { path: "inventory", element: <Inventory /> },
      { path: "scan", element: <PrescriptionScanner /> },
      { path: "reports", element: <Reports /> },
      { path: "caregivers", element: <Caregivers /> },
      { path: "settings", element: <Settings /> },
      { path: "profile", element: <Profile /> },
    ],
  },
  {
    path: "*",
    element: (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center">
          <h1 className="text-6xl mb-4">404</h1>
          <p className="text-xl text-muted-foreground mb-6">Page not found</p>
          <a href="/" className="text-primary underline">Go back home</a>
        </div>
      </div>
    ),
  },
]);
