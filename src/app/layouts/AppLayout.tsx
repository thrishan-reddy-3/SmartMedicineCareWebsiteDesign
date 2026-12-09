import { Outlet, useNavigate, useLocation } from "react-router";
import { Heart, LayoutDashboard, Pill, Calendar, BarChart3, Package, ScanLine, FileText, Users, Settings, User, Bell, Menu, X } from "lucide-react";
import { useApp } from "../context/AppContext";
import { useState, useEffect } from "react";
import MedicineReminder from "../components/MedicineReminder";

export default function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, pendingReminder } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/app" },
    { icon: Pill, label: "Medicines", path: "/app/medicines" },
    { icon: Calendar, label: "Calendar", path: "/app/calendar" },
    { icon: BarChart3, label: "Analytics", path: "/app/analytics" },
    { icon: Package, label: "Inventory", path: "/app/inventory" },
    { icon: ScanLine, label: "Scan Prescription", path: "/app/scan" },
    { icon: FileText, label: "Reports", path: "/app/reports" },
    { icon: Users, label: "Caregivers", path: "/app/caregivers" },
    { icon: Settings, label: "Settings", path: "/app/settings" },
    { icon: User, label: "Profile", path: "/app/profile" },
  ];

  const isActive = (path: string) => {
    if (path === "/app") {
      return location.pathname === "/app";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {pendingReminder && <MedicineReminder />}

      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" fill="white" />
              </div>
              <div>
                <h1 className="text-xl text-gray-900">Smart Medicine Care</h1>
                <p className="text-sm text-gray-600">Welcome, {user?.name}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="p-3 hover:bg-gray-100 rounded-xl transition-colors relative">
                <Bell className="w-6 h-6 text-gray-700" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-3 hover:bg-gray-100 rounded-xl transition-colors"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex max-w-7xl mx-auto">
        <aside className={`
          ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 fixed lg:sticky top-20 left-0 h-[calc(100vh-5rem)]
          w-72 bg-white border-r border-gray-200 p-4 transition-transform duration-300 z-30
          overflow-y-auto
        `}>
          <nav className="space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.path}
                onClick={() => {
                  navigate(item.path);
                  setMobileMenuOpen(false);
                }}
                className={`
                  w-full flex items-center gap-4 px-6 py-4 rounded-xl transition-all text-lg
                  ${isActive(item.path)
                    ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-lg'
                    : 'hover:bg-gray-100 text-gray-700'
                  }
                `}
              >
                <item.icon className="w-6 h-6" />
                <span>{item.label}</span>
              </button>
            ))}

            <button
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="w-full flex items-center gap-4 px-6 py-4 rounded-xl transition-all text-lg hover:bg-red-50 text-red-600 mt-4 border-2 border-red-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span>Sign Out</span>
            </button>
          </nav>
        </aside>

        {mobileMenuOpen && (
          <div
            className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-20 top-20"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-h-[calc(100vh-5rem)]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
