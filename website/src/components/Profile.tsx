import { ChevronRight, User, Mail, Phone, MapPin, LogOut, Bell, Shield, HelpCircle, FileText, Zap, Car, UserCircle, ChevronLeft, Trash2, Gauge, Award } from 'lucide-react';
import { User as UserType } from '../AppMain';
import { motion } from 'motion/react';
import logo from 'figma:asset/280d1253184174579f0e4cf06f66c506cef3aae0.png';

interface ProfileProps {
  user: UserType;
  onLogout: () => void;
  onDeleteAccount: () => void;
  onAccountInfo: () => void;
  onHelp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function Profile({ user, onLogout, onDeleteAccount, onAccountInfo, onHelp, onPrivacy, onTerms }: ProfileProps) {
  return (
    <div className="min-h-screen bg-black pb-24 overflow-hidden" dir="rtl">
      {/* Dashboard Background - Car Interior Style */}
      <div className="fixed inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1760448970496-0a6a9b8bcd1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjBpbnRlcmlvciUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NzIyMDQzNTR8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="dashboard"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black"></div>
        
        {/* Speedometer Effect Background */}
        <div className="absolute top-0 right-0 w-64 h-64 opacity-30">
          <img 
            src="https://images.unsplash.com/photo-1714683960864-d8b33cb59f38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBzcGVlZG9tZXRlciUyMG5pZ2h0JTIwbGlnaHRzfGVufDF8fHx8MTc3MjIwNzcxN3ww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="speedometer"
            className="w-full h-full object-cover rounded-full blur-xl"
          />
        </div>
        
        {/* Animated Grid Lines - Like Car HUD */}
        <div className="absolute inset-0 opacity-10">
          <div className="h-full w-full" style={{
            backgroundImage: 'linear-gradient(#0ea1f0 1px, transparent 1px), linear-gradient(90deg, #0ea1f0 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-md mx-auto px-4 pt-6">
        {/* Dashboard Header - Like Car Display */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          {/* Top Status Bar */}
          <div className="flex items-center justify-between mb-4 px-2">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#0ea1f0] rounded-full animate-pulse"></div>
              <span className="text-[#0ea1f0] text-xs font-mono">ONLINE</span>
            </div>
            <div className="flex items-center gap-2 text-white/50 text-xs">
              <Zap className="w-3 h-3" />
              <span className="font-mono">100%</span>
            </div>
          </div>

          {/* Main Dashboard Display */}
          <div className="relative bg-gradient-to-br from-[#0ea1f0]/20 via-[#5282eb]/20 to-[#38657d]/20 backdrop-blur-2xl border-2 border-[#0ea1f0]/30 rounded-3xl p-6 overflow-hidden shadow-2xl">
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0ea1f0]/0 via-[#0ea1f0]/20 to-[#0ea1f0]/0 animate-pulse"></div>
            
            {/* Decorative Corner Lines */}
            <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-[#0ea1f0]/50 rounded-tr-lg"></div>
            <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-[#0ea1f0]/50 rounded-bl-lg"></div>

            <div className="relative z-10">
              {/* User Profile Section - Like Driver Info */}
              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                  <motion.div
                    animate={{ 
                      boxShadow: ['0 0 20px rgba(14, 161, 240, 0.5)', '0 0 40px rgba(14, 161, 240, 0.8)', '0 0 20px rgba(14, 161, 240, 0.5)']
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-20 h-20 rounded-full border-4 border-[#0ea1f0] overflow-hidden"
                  >
                    <img 
                      src={user.photoURL} 
                      alt={user.name}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  
                  {/* Status Indicator */}
                  <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-black rounded-full flex items-center justify-center border-2 border-[#0ea1f0]">
                    <Car className="w-4 h-4 text-[#0ea1f0]" />
                  </div>
                </div>

                <div className="flex-1">
                  <h2 className="text-xl text-white font-bold mb-0.5 tracking-wide">{user.name}</h2>
                  <p className="text-[#0ea1f0] text-xs font-mono mb-2">{user.email}</p>
                  
                  {/* Status Badge */}
                  <div className="inline-flex items-center gap-1.5 bg-[#0ea1f0]/20 border border-[#0ea1f0]/40 rounded-full px-3 py-1">
                    <Award className="w-3 h-3 text-[#0ea1f0]" />
                    <span className="text-[#0ea1f0] text-xs font-medium">PREMIUM MEMBER</span>
                  </div>
                </div>
              </div>

              {/* Stats Dashboard - Like Car Metrics */}
              <div className="grid grid-cols-3 gap-3">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="bg-black/40 backdrop-blur-sm border border-[#0ea1f0]/30 rounded-xl p-3 text-center"
                >
                  <Gauge className="w-5 h-5 text-[#0ea1f0] mx-auto mb-1" />
                  <p className="text-2xl font-bold text-white font-mono">12</p>
                  <p className="text-[10px] text-white/60">فحوصات</p>
                </motion.div>

                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="bg-black/40 backdrop-blur-sm border border-[#5282eb]/30 rounded-xl p-3 text-center"
                >
                  <Zap className="w-5 h-5 text-[#5282eb] mx-auto mb-1" />
                  <p className="text-2xl font-bold text-white font-mono">98%</p>
                  <p className="text-[10px] text-white/60">التقييم</p>
                </motion.div>

                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="bg-black/40 backdrop-blur-sm border border-[#38657d]/30 rounded-xl p-3 text-center"
                >
                  <Award className="w-5 h-5 text-[#38657d] mx-auto mb-1" />
                  <p className="text-2xl font-bold text-white font-mono">5★</p>
                  <p className="text-[10px] text-white/60">جودة</p>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Control Panel - Like Car Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-3"
        >
          {/* Primary Controls Grid */}
          <div className="grid grid-cols-2 gap-3">
            {/* Account Info */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onAccountInfo}
              className="relative bg-gradient-to-br from-[#0ea1f0]/20 to-[#5282eb]/20 backdrop-blur-xl border border-[#0ea1f0]/30 rounded-2xl p-4 text-right overflow-hidden group"
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#0ea1f0]/0 to-[#0ea1f0]/30 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="relative z-10">
                <div className="w-12 h-12 bg-[#0ea1f0]/30 rounded-xl flex items-center justify-center mb-3 group-hover:bg-[#0ea1f0]/50 transition-colors">
                  <UserCircle className="w-6 h-6 text-[#0ea1f0]" />
                </div>
                <h3 className="text-white font-medium text-sm mb-1">معلومات الحساب</h3>
                <p className="text-white/50 text-[10px]">إدارة بياناتك</p>
              </div>
              
              {/* Corner Accent */}
              <div className="absolute top-2 left-2 w-6 h-6 border-t border-l border-[#0ea1f0]/50 rounded-tl-lg"></div>
            </motion.button>

            {/* Settings */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onHelp}
              className="relative bg-gradient-to-br from-[#5282eb]/20 to-[#38657d]/20 backdrop-blur-xl border border-[#5282eb]/30 rounded-2xl p-4 text-right overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#5282eb]/0 to-[#5282eb]/30 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="relative z-10">
                <div className="w-12 h-12 bg-[#5282eb]/30 rounded-xl flex items-center justify-center mb-3 group-hover:bg-[#5282eb]/50 transition-colors">
                  <HelpCircle className="w-6 h-6 text-[#5282eb]" />
                </div>
                <h3 className="text-white font-medium text-sm mb-1">المساعدة</h3>
                <p className="text-white/50 text-[10px]">الدعم الفني</p>
              </div>
              
              <div className="absolute top-2 left-2 w-6 h-6 border-t border-l border-[#5282eb]/50 rounded-tl-lg"></div>
            </motion.button>
          </div>

          {/* Secondary Controls - Compact List */}
          <motion.div
            className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden"
          >
            <button
              onClick={onPrivacy}
              className="w-full flex items-center gap-3 p-4 hover:bg-[#0ea1f0]/10 transition-all border-b border-white/5 group"
            >
              <div className="w-10 h-10 bg-[#38657d]/20 rounded-lg flex items-center justify-center group-hover:bg-[#38657d]/40 transition-colors">
                <Shield className="w-5 h-5 text-[#38657d]" />
              </div>
              <div className="flex-1 text-right">
                <h3 className="text-white text-sm font-medium">سياسة الخصوصية</h3>
              </div>
              <ChevronLeft className="w-4 h-4 text-white/30 group-hover:text-[#0ea1f0] transition-colors" />
            </button>

            <button
              onClick={onTerms}
              className="w-full flex items-center gap-3 p-4 hover:bg-[#0ea1f0]/10 transition-all border-b border-white/5 group"
            >
              <div className="w-10 h-10 bg-[#0ea1f0]/20 rounded-lg flex items-center justify-center group-hover:bg-[#0ea1f0]/40 transition-colors">
                <FileText className="w-5 h-5 text-[#0ea1f0]" />
              </div>
              <div className="flex-1 text-right">
                <h3 className="text-white text-sm font-medium">الشروط والأحكام</h3>
              </div>
              <ChevronLeft className="w-4 h-4 text-white/30 group-hover:text-[#0ea1f0] transition-colors" />
            </button>

            <button
              onClick={onLogout}
              className="w-full flex items-center gap-3 p-4 hover:bg-[#5282eb]/10 transition-all border-b border-white/5 group"
            >
              <div className="w-10 h-10 bg-[#5282eb]/20 rounded-lg flex items-center justify-center group-hover:bg-[#5282eb]/40 transition-colors">
                <LogOut className="w-5 h-5 text-[#5282eb]" />
              </div>
              <div className="flex-1 text-right">
                <h3 className="text-white text-sm font-medium">تسجيل الخروج</h3>
              </div>
              <ChevronLeft className="w-4 h-4 text-white/30 group-hover:text-[#5282eb] transition-colors" />
            </button>

            <button
              onClick={onDeleteAccount}
              className="w-full flex items-center gap-3 p-4 hover:bg-red-500/10 transition-all group"
            >
              <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center border border-red-500/30 group-hover:bg-red-500/30 transition-colors">
                <Trash2 className="w-5 h-5 text-red-400" />
              </div>
              <div className="flex-1 text-right">
                <h3 className="text-red-400 text-sm font-medium">حذف الحساب</h3>
              </div>
              <ChevronLeft className="w-4 h-4 text-red-400/30 group-hover:text-red-400 transition-colors" />
            </button>
          </motion.div>
        </motion.div>

        {/* Footer - Company Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 mb-4"
        >
          <div className="bg-gradient-to-r from-[#0ea1f0]/10 via-[#5282eb]/10 to-[#38657d]/10 backdrop-blur-xl border border-[#0ea1f0]/20 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#0ea1f0] to-[#5282eb] rounded-xl flex items-center justify-center shadow-lg shadow-[#0ea1f0]/50 p-2">
                  <img src={logo} alt="AL ESTABRAK" className="w-full h-full object-contain" />
                </div>
                <div>
                  <p className="text-white text-sm font-bold">AL ESTABRAK</p>
                  <p className="text-white/50 text-[10px] font-mono">ENTREPRISES v1.0.0</p>
                </div>
              </div>
              
              {/* Status Lights */}
              <div className="flex gap-2">
                <div className="w-2 h-2 bg-[#0ea1f0] rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-[#5282eb] rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-[#38657d] rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}