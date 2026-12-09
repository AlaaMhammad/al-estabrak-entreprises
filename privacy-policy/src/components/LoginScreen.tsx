import { useState } from 'react';
import { User } from '../App';
import { Mail, Lock, Eye, EyeOff, AlertCircle, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface LoginScreenProps {
  onLogin: (user: User) => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export function LoginScreen({ onLogin, onForgotPassword, onSignUp, onPrivacy, onTerms }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // بيانات الحساب التجريبي
  const DEMO_EMAIL = 'demo@alestabrakentreprises.com';
  const DEMO_PASSWORD = '123456';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('يرجى إدخال البريد الإلكتروني وكلمة المرور');
      return;
    }

    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      const user: User = {
        name: 'مستخدم تجريبي',
        email: DEMO_EMAIL,
        photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
      };
      onLogin(user);
    } else {
      setError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden" dir="rtl">
      {/* Dashboard Background */}
      <div className="fixed inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1768974522043-08af8dc45871?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjB3b3Jrc2hvcCUyMGdhcmFnZSUyMG5pZ2h0fGVufDF8fHx8MTc3MjIwOTA1MXww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="garage"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black"></div>
        
        {/* HUD Grid */}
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
          <h1 className="text-3xl text-white font-bold tracking-wide mb-2">AL ESTABRAK</h1>
          <div className="flex items-center justify-center gap-2 mb-1">
            <div className="h-px w-6 bg-[#0ea1f0]"></div>
            <span className="text-[#0ea1f0] text-sm font-mono">ENTREPRISES</span>
            <div className="h-px w-6 bg-[#0ea1f0]"></div>
          </div>
          <p className="text-white/70 text-sm">فحص السيارات قبل الشراء</p>
          
          {/* Status Indicator */}
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="w-2 h-2 bg-[#0ea1f0] rounded-full animate-pulse"></div>
            <span className="text-[#0ea1f0] text-xs font-mono">SYSTEM READY</span>
          </div>
        </motion.div>

        {/* Login Form */}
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
              <h2 className="text-xl text-white font-bold">تسجيل الدخول</h2>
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
                <label className="block text-sm text-white/90 mb-2 font-mono">EMAIL</label>
                <div className="relative">
                  <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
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

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 accent-[#0ea1f0]"
                  />
                  <span className="text-sm text-white/70 group-hover:text-white transition-colors">تذكرني</span>
                </label>
                <button
                  type="button"
                  onClick={onForgotPassword}
                  className="text-sm text-[#0ea1f0] hover:text-white transition-colors"
                >
                  نسيت كلمة المرور؟
                </button>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-gradient-to-r from-[#0ea1f0] to-[#5282eb] text-white py-3 rounded-xl font-medium shadow-2xl shadow-[#0ea1f0]/50 hover:shadow-[#0ea1f0]/70 transition-all relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                <span className="relative z-10 font-mono">ACCESS SYSTEM</span>
              </motion.button>

              <div className="text-center">
                <span className="text-white/60 text-sm">ليس لديك حساب؟ </span>
                <button
                  type="button"
                  onClick={onSignUp}
                  className="text-[#0ea1f0] hover:text-white transition-colors font-medium"
                >
                  إنشاء حساب جديد
                </button>
              </div>
            </form>
          </div>
        </motion.div>

        {/* Demo Account Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 bg-black/40 backdrop-blur-xl border border-[#0ea1f0]/20 rounded-xl p-4"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-[#0ea1f0]/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-lg">💡</span>
            </div>
            <div>
              <p className="text-white text-sm mb-2 font-medium">حساب تجريبي:</p>
              <p className="text-[#0ea1f0] text-xs font-mono mb-1">البريد: {DEMO_EMAIL}</p>
              <p className="text-[#0ea1f0] text-xs font-mono">كلمة المرور: {DEMO_PASSWORD}</p>
            </div>
          </div>
        </motion.div>

        {/* Footer Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-6 text-center"
        >
          <div className="flex items-center justify-center gap-4 text-white/50 text-xs">
            {onPrivacy && (
              <>
                <button onClick={onPrivacy} className="hover:text-[#0ea1f0] transition-colors font-mono">
                  PRIVACY
                </button>
                <div className="w-1 h-1 bg-white/30 rounded-full"></div>
              </>
            )}
            {onTerms && (
              <button onClick={onTerms} className="hover:text-[#0ea1f0] transition-colors font-mono">
                TERMS
              </button>
            )}
          </div>
          <p className="text-white/30 text-xs mt-3 font-mono">v1.0.0 • ESTABRAK SYSTEM</p>
        </motion.div>
      </div>
    </div>
  );
}
