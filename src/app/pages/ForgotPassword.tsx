import { useState } from "react";
import { Link } from "react-router";
import { Mail, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success('Password reset link sent to your email!');
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8">
      <Link to="/auth/login" className="inline-flex items-center gap-2 text-lg text-blue-600 hover:text-blue-700 mb-6">
        <ArrowLeft className="w-5 h-5" />
        Back to Login
      </Link>

      <h2 className="text-3xl text-center text-gray-900 mb-2">Forgot Password?</h2>
      <p className="text-lg text-center text-gray-600 mb-8">
        Don't worry, we'll send you reset instructions
      </p>

      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-6">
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

          <button
            type="submit"
            className="w-full py-5 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-xl text-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            Send Reset Link
          </button>
        </form>
      ) : (
        <div className="text-center py-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Mail className="w-10 h-10 text-green-600" />
          </div>
          <h3 className="text-2xl text-gray-900 mb-4">Check Your Email</h3>
          <p className="text-lg text-gray-600 mb-6">
            We've sent a password reset link to<br />
            <strong>{email}</strong>
          </p>
          <Link
            to="/auth/login"
            className="inline-block px-8 py-4 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-xl text-lg shadow-lg hover:shadow-xl transition-all"
          >
            Back to Login
          </Link>
        </div>
      )}
    </div>
  );
}
