import { Outlet } from "react-router";
import { Heart } from "lucide-react";

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-2xl flex items-center justify-center shadow-lg">
              <Heart className="w-8 h-8 text-white" fill="white" />
            </div>
            <div className="text-left">
              <h1 className="text-3xl text-gray-900">Smart Medicine</h1>
              <p className="text-lg text-gray-600">Care</p>
            </div>
          </div>
        </div>
        <Outlet />
      </div>
    </div>
  );
}
