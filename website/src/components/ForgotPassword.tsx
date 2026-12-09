import { useState } from 'react';
import { ChevronRight, Mail, CheckCircle, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import logo from 'figma:asset/280d1253184174579f0e4cf06f66c506cef3aae0.png';

interface ForgotPasswordProps {
  onBack: () => void;
}

export function ForgotPassword({ onBack }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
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
        </div>

        <div className="max-w-md w-full relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative bg-gradient-to-br from-[#0ea1f0]/20 via-[#5282eb]/20 to-[#38657d]/20 backdrop-blur-2xl rounded-2xl p-8 shadow-2xl border-2 border-[#0ea1f0]/30 overflow-hidden text-center"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#0ea1f0]/0 via-[#0ea1f0]/20 to-[#0ea1f0]/0 animate-pulse"></div>
            
            <div className="relative z-10">
              <div className="flex justify-center mb-6">
                <motion.div
                  animate={{ 
                    boxShadow: ['0 0 20px rgba(16, 185, 129, 0.5)', '0 0 40px rgba(16, 185, 129, 0.8)', '0 0 20px rgba(16, 185, 129, 0.5)']
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center"
                >
                  <CheckCircle className="w-12 h-12 text-white" />
                </motion.div>
              </div>
              <h2 className="text-2xl text-white font-bold mb-4 flex items-center justify-center gap-2">
                تم إرسال الرابط!
                <Zap className="w-5 h-5 text-green-400" />
              </h2>
              <p className="text-white/80 mb-6 leading-relaxed">
                تم إرسال رابط إعادة تعين كلمة المرور إلى بريدك الإلكتروني. يرجى التحقق من صندوق الوارد الخاص بك.
              </p>
              <p className="text-green-400 text-sm font-mono mb-6">{email}</p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onBack}
                className="w-full bg-gradient-to-r from-[#0ea1f0] to-[#5282eb] text-white py-3 rounded-xl font-medium shadow-2xl shadow-[#0ea1f0]/50 transition-all relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                <span className="relative z-10 font-bold">العودة لتسجيل الدخول</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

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
          <span>رجوع</span>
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
            <div className="w-24 h-24 bg-gradient-to-br from-[#0ea1f0] to-[#5282eb] rounded-2xl flex items-center justify-center border-2 border-[#0ea1f0]/50 p-5">
              <img src={logo} alt="AL ESTABRAK" className="w-full h-full object-contain" />
            </div>
          </motion.div>
          <h1 className="text-2xl text-white font-bold mb-2">استعادة كلمة المرور</h1>
          <p className="text-[#0ea1f0] text-sm font-mono">PASSWORD RECOVERY</p>
          
          {/* Status Indicator */}
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="w-2 h-2 bg-[#0ea1f0] rounded-full animate-pulse"></div>
            <span className="text-[#0ea1f0] text-xs font-mono">RECOVERY SYSTEM</span>
          </div>
        </motion.div>

        {/* Form */}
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
            <p className="text-white/80 mb-6 text-center text-sm">
              أدخل بريدك الإلكتروني وسنرسل لك رابطاً لإعادة تعيين كلمة المرور
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Input */}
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
                    required
                  />
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-gradient-to-r from-[#0ea1f0] to-[#5282eb] text-white py-3 rounded-xl font-medium shadow-2xl shadow-[#0ea1f0]/50 hover:shadow-[#0ea1f0]/70 transition-all relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                <span className="relative z-10 font-bold">إرسال رابط الاستعادة</span>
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
          <p className="text-white/30 text-xs">AL ESTABRAK ENTREPRISES</p>
        </motion.div>
      </div>
    </div>
  );
}