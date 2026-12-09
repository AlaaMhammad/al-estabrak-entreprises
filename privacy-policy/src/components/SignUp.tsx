import { useState } from 'react';
import { User } from '../App';
import { ChevronRight, User as UserIcon, Mail, Lock, Eye, EyeOff, AlertCircle, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface SignUpProps {
  onSignUp: (user: User) => void;
  onBack: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function SignUp({ onSignUp, onBack, onPrivacy, onTerms }: SignUpProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!formData.name || !formData.email || !formData.password) {
      setError('يرجى ملء جميع الحقول');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('كلمات المرور غير متطابقة');
      return;
    }

    if (formData.password.length < 6) {
      setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    if (!agreedToTerms) {
      setError('يرجى الموافقة على الشروط والأحكام');
      return;
    }

    const newUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
    };

    onSignUp(newUser);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden" dir="rtl">
      {/* Dashboard Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-black"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="h-full w-full" style={{
            backgroundImage: 'linear-gradient(#0ea1f0 1px, transparent 1px), linear-gradient(90deg, #0ea1f0 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}></div>
        </div>

        {/* Animated Glows */}
        <div className="absolute top-20 right-20 w-96 h-96 bg-[#0ea1f0] rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#5282eb] rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="max-w-md w-full my-8 relative z-10">
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          onClick={onBack}
          className="mb-6 text-[#0ea1f0] hover:text-white flex items-center gap-2 transition-colors bg-black/40 backdrop-blur-sm rounded-xl px-4 py-2 border border-[#0ea1f0]/30"
        >
          <ChevronRight className="w-5 h-5" />
          <span className="font-mono text-sm">BACK</span>
        </motion.button>

        {/* Logo Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <motion.div
            animate={{ 
              boxShadow: ['0 0 20px rgba(14, 161, 240, 0.5)', '0 0 60px rgba(14, 161, 240, 0.8)', '0 0 20px rgba(14, 161, 240, 0.5)']
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex justify-center mb-6"
          >
            <div className="w-24 h-24 bg-gradient-to-br from-[#0ea1f0] to-[#5282eb] rounded-2xl flex items-center justify-center border-2 border-[#0ea1f0]/50">
              <span className="text-5xl">🚗</span>
            </div>
          </motion.div>
          <h1 className="text-3xl text-white font-bold tracking-wide mb-2">إنشاء حساب جديد</h1>
          <p className="text-[#0ea1f0] text-sm font-mono">CREATE NEW ACCOUNT</p>
          
          {/* Status Indicator */}
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="w-2 h-2 bg-[#0ea1f0] rounded-full animate-pulse"></div>
            <span className="text-[#0ea1f0] text-xs font-mono">REGISTRATION SYSTEM</span>
          </div>
        </motion.div>

        {/* Sign Up Form */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative bg-gradient-to-br from-[#0ea1f0]/20 via-[#5282eb]/20 to-[#38657d]/20 backdrop-blur-2xl rounded-2xl p-8 shadow-2xl border-2 border-[#0ea1f0]/30 overflow-hidden"
        >
          {/* Animated Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0ea1f0]/0 via-[#0ea1f0]/20 to-[#0ea1f0]/0 animate-pulse"></div>
          
          {/* Corner Decorations */}
          <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-[#0ea1f0]/50 rounded-tr-lg"></div>
          <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-[#0ea1f0]/50 rounded-bl-lg"></div>

          <div className="relative z-10">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Zap className="w-5 h-5 text-[#0ea1f0]" />
              <h2 className="text-xl text-white font-bold">التسجيل</h2>
              <Zap className="w-5 h-5 text-[#0ea1f0]" />
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-500/20 backdrop-blur-sm border border-red-500/50 rounded-xl p-3 flex items-start gap-2"
                >
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="text-red-400 text-sm">{error}</p>
                </motion.div>
              )}

              <div>
                <label className="block text-sm text-white/90 mb-2 font-mono">FULL NAME</label>
                <div className="relative">
                  <UserIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pr-11 pl-4 py-3 border-2 border-white/20 rounded-xl focus:outline-none focus:border-[#0ea1f0] transition-colors bg-black/40 backdrop-blur-sm text-white placeholder-white/40"
                    placeholder="الاسم الكامل"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-white/90 mb-2 font-mono">EMAIL</label>
                <div className="relative">
                  <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pr-11 pl-4 py-3 border-2 border-white/20 rounded-xl focus:outline-none focus:border-[#0ea1f0] transition-colors bg-black/40 backdrop-blur-sm text-white placeholder-white/40"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-white/90 mb-2 font-mono">PASSWORD</label>
                <div className="relative">
                  <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full pr-11 pl-12 py-3 border-2 border-white/20 rounded-xl focus:outline-none focus:border-[#0ea1f0] transition-colors bg-black/40 backdrop-blur-sm text-white placeholder-white/40"
                    placeholder="••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 hover:text-[#0ea1f0] transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm text-white/90 mb-2 font-mono">CONFIRM PASSWORD</label>
                <div className="relative">
                  <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="w-full pr-11 pl-4 py-3 border-2 border-white/20 rounded-xl focus:outline-none focus:border-[#0ea1f0] transition-colors bg-black/40 backdrop-blur-sm text-white placeholder-white/40"
                    placeholder="••••••"
                  />
                </div>
              </div>

              <div className="flex items-start gap-2">
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="mt-1 accent-[#0ea1f0]"
                />
                <p className="text-sm text-white/70">
                  أوافق على{' '}
                  <button type="button" onClick={onTerms} className="text-[#0ea1f0] hover:text-white transition-colors">
                    الشروط والأحكام
                  </button>
                  {' '}و{' '}
                  <button type="button" onClick={onPrivacy} className="text-[#0ea1f0] hover:text-white transition-colors">
                    سياسة الخصوصية
                  </button>
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-gradient-to-r from-[#0ea1f0] to-[#5282eb] text-white py-3 rounded-xl font-medium shadow-2xl shadow-[#0ea1f0]/50 hover:shadow-[#0ea1f0]/70 transition-all relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                <span className="relative z-10 font-mono">CREATE ACCOUNT</span>
              </motion.button>
            </form>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 text-center"
        >
          <p className="text-white/30 text-xs font-mono">v1.0.0 • ESTABRAK SYSTEM</p>
        </motion.div>
      </div>
    </div>
  );
}
