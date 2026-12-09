import { useNavigate } from "react-router";
import { Heart, Pill, Bell, Calendar, Users, Shield, BarChart3, Clock, CheckCircle, Star } from "lucide-react";

export default function LandingPage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Bell,
      title: "Smart Reminders",
      description: "Never miss a dose with intelligent voice and visual reminders in your language"
    },
    {
      icon: Shield,
      title: "Double Confirmation",
      description: "Prevents accidental clicks with our unique double-check system"
    },
    {
      icon: Users,
      title: "Caregiver Alerts",
      description: "Family members get instant notifications if medicines are missed"
    },
    {
      icon: Calendar,
      title: "Medicine Calendar",
      description: "Track your entire medicine history with our visual calendar"
    },
    {
      icon: BarChart3,
      title: "Health Analytics",
      description: "Beautiful charts showing your adherence and health trends"
    },
    {
      icon: Clock,
      title: "Auto Retry",
      description: "Smart retry system reminds you again if you're not ready"
    }
  ];

  const testimonials = [
    {
      name: "Lakshmi Devi",
      age: 72,
      text: "This app has changed my life! I never forget my blood pressure medicine anymore. The Kannada voice reminder is so helpful!",
      rating: 5
    },
    {
      name: "Ravi Kumar",
      age: 45,
      role: "Caregiver",
      text: "As a son caring for my elderly father, the caregiver alerts give me peace of mind. I know immediately if he misses his diabetes medication.",
      rating: 5
    },
    {
      name: "Sunita Sharma",
      age: 68,
      text: "The large buttons and simple design make it so easy to use. My grandchildren set it up for me and now I'm managing 5 different medicines!",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl flex items-center justify-center shadow-lg">
                <Heart className="w-6 h-6 text-white" fill="white" />
              </div>
              <div>
                <h1 className="text-2xl text-gray-900">Smart Medicine Care</h1>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/auth/login')}
                className="px-6 py-3 text-lg text-blue-600 hover:text-blue-700 transition-colors"
              >
                Login
              </button>
              <button
                onClick={() => navigate('/auth/signup')}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-xl text-lg shadow-lg hover:shadow-xl transition-all"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-green-500 rounded-3xl flex items-center justify-center shadow-2xl animate-pulse">
                <Heart className="w-16 h-16 text-white" fill="white" />
              </div>
            </div>

            <h1 className="text-5xl sm:text-7xl text-gray-900 mb-6">
              Never Miss Medicines Again
            </h1>

            <p className="text-2xl sm:text-3xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              India's most intelligent medicine reminder system designed specifically for elderly users and their families
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <button
                onClick={() => navigate('/auth/signup')}
                className="px-12 py-6 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-2xl text-2xl shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-200 flex items-center gap-3"
              >
                <CheckCircle className="w-8 h-8" />
                Get Started Free
              </button>
              <button
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-12 py-6 bg-white text-blue-600 border-2 border-blue-500 rounded-2xl text-2xl shadow-lg hover:shadow-xl transition-all duration-200"
              >
                Explore Features
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <p className="text-5xl text-blue-600 mb-2">10K+</p>
                <p className="text-xl text-gray-600">Happy Users</p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <p className="text-5xl text-green-600 mb-2">98%</p>
                <p className="text-xl text-gray-600">Adherence Rate</p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <p className="text-5xl text-purple-600 mb-2">24/7</p>
                <p className="text-xl text-gray-600">Smart Monitoring</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl text-gray-900 mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-600">Everything you need for safe and reliable medicine management</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-lg text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl text-gray-900 mb-4">What Our Users Say</h2>
            <p className="text-xl text-gray-600">Real stories from real people</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">"{testimonial.text}"</p>
                <div className="border-t border-gray-200 pt-4">
                  <p className="text-xl text-gray-900">{testimonial.name}, {testimonial.age}</p>
                  {testimonial.role && <p className="text-base text-gray-600">{testimonial.role}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-blue-500 to-green-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-8">
            <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow-2xl">
              <Users className="w-12 h-12 text-blue-600" />
            </div>
          </div>
          <h2 className="text-4xl sm:text-5xl text-white mb-6">For Caregivers & Family</h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Stay connected with your elderly loved ones. Get instant alerts if medicines are missed. Access detailed health reports. Peace of mind, anytime, anywhere.
          </p>
          <button
            onClick={() => navigate('/auth/signup')}
            className="px-12 py-6 bg-white text-blue-600 rounded-2xl text-2xl shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-200"
          >
            Start Caring Today
          </button>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" fill="white" />
              </div>
              <div>
                <p className="text-xl">Smart Medicine Care</p>
                <p className="text-sm text-gray-400">Healthcare for Everyone</p>
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-gray-400">© 2026 Smart Medicine Care. All rights reserved.</p>
              <p className="text-sm text-gray-500">Made with love for elderly care</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
