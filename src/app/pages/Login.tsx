import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { useApp } from "../context/AppContext";
import { Mail, Lock, Eye, EyeOff, Phone } from "lucide-react";
import { toast } from "sonner";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useApp();
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await login(email, password);
      toast.success('Welcome back!');
      navigate('/app');
    } catch (error) {
      toast.error('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePhoneLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/auth/otp-verification', { state: { phone } });
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8">
      <h2 className="text-3xl text-center text-gray-900 mb-2">Welcome Back</h2>
      <p className="text-lg text-center text-gray-600 mb-8">Sign in to continue</p>

      <div className="flex gap-2 mb-8">
        <button
          onClick={() => setLoginMethod('email')}
          className={`flex-1 py-4 rounded-xl text-lg transition-all ${
            loginMethod === 'email'
              ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-lg'
              : 'bg-gray-100 text-gray-600'
          }`}
        >
          <Mail className="w-5 h-5 inline mr-2" />
          Email
        </button>
        <button
          onClick={() => setLoginMethod('phone')}
          className={`flex-1 py-4 rounded-xl text-lg transition-all ${
            loginMethod === 'phone'
              ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-lg'
              : 'bg-gray-100 text-gray-600'
          }`}
        >
          <Phone className="w-5 h-5 inline mr-2" />
          Phone
        </button>
      </div>

      {loginMethod === 'email' ? (
        <form onSubmit={handleEmailLogin} className="space-y-6">
          <div>
            <label className="block text-lg text-gray-700 mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full pl-14 pr-4 py-4 border-2 border-gray-200 rounded-xl text-lg focus:border-blue-500 focus:outline-none transition-colors"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-lg text-gray-700 mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full pl-14 pr-14 py-4 border-2 border-gray-200 rounded-xl text-lg focus:border-blue-500 focus:outline-none transition-colors"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-5 h-5 rounded border-gray-300" />
              <span className="text-lg text-gray-600">Remember me</span>
            </label>
            <Link to="/auth/forgot-password" className="text-lg text-blue-600 hover:text-blue-700">
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-5 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-xl text-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      ) : (
        <form onSubmit={handlePhoneLogin} className="space-y-6">
          <div>
            <label className="block text-lg text-gray-700 mb-2">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 9876543210"
                className="w-full pl-14 pr-4 py-4 border-2 border-gray-200 rounded-xl text-lg focus:border-blue-500 focus:outline-none transition-colors"
                required
              />
            </div>
            <p className="text-sm text-gray-500 mt-2">We'll send you a verification code</p>
          </div>

          <button
            type="submit"
            className="w-full py-5 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-xl text-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            Send OTP
          </button>
        </form>
      )}

      <div className="mt-8 text-center">
        <p className="text-lg text-gray-600">
          Don't have an account?{' '}
          <Link to="/auth/signup" className="text-blue-600 hover:text-blue-700">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
