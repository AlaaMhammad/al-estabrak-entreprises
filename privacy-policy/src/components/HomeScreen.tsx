import { Search, Wrench, Zap, Shield, FileCheck, Clock, Car, Gauge, CheckCircle2, Award, TrendingUp } from 'lucide-react';
import { Order } from '../App';
import { motion } from 'motion/react';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(order => order.status === 'pending');
  const inProgressOrders = orders.filter(order => order.status === 'in-progress');

  return (
    <div className="pb-24 bg-black min-h-screen overflow-hidden">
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
      </div>

      {/* Main Content */}
      <div className="relative z-10 px-4 pt-6">
        {/* Top Status Bar */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-6 px-2"
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#0ea1f0] rounded-full animate-pulse"></div>
            <span className="text-[#0ea1f0] text-xs font-mono">SYSTEM READY</span>
          </div>
          <div className="flex gap-2">
            <div className="w-2 h-2 bg-[#0ea1f0] rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-[#5282eb] rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-[#38657d] rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </motion.div>

        {/* Hero Dashboard */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-br from-[#0ea1f0]/20 via-[#5282eb]/20 to-[#38657d]/20 backdrop-blur-2xl border-2 border-[#0ea1f0]/30 rounded-3xl p-6 mb-6 overflow-hidden shadow-2xl"
        >
          {/* Animated Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0ea1f0]/0 via-[#0ea1f0]/20 to-[#0ea1f0]/0 animate-pulse"></div>
          
          {/* Corner Decorations */}
          <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-[#0ea1f0]/50 rounded-tr-lg"></div>
          <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-[#0ea1f0]/50 rounded-bl-lg"></div>

          <div className="relative z-10">
            {/* Logo */}
            <div className="text-center mb-6">
              <motion.div
                animate={{ 
                  boxShadow: ['0 0 20px rgba(14, 161, 240, 0.5)', '0 0 40px rgba(14, 161, 240, 0.8)', '0 0 20px rgba(14, 161, 240, 0.5)']
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#0ea1f0] to-[#5282eb] rounded-2xl mb-3 border-2 border-[#0ea1f0]/50"
              >
                <span className="text-5xl">🚗</span>
              </motion.div>
              <h1 className="text-2xl text-white font-bold tracking-wide mb-1">
                AL ESTABRAK
              </h1>
              <div className="flex items-center justify-center gap-2">
                <div className="h-px w-6 bg-[#0ea1f0]"></div>
                <span className="text-[#0ea1f0] text-xs font-mono">ENTREPRISES</span>
                <div className="h-px w-6 bg-[#0ea1f0]"></div>
              </div>
            </div>

            {/* Main Title */}
            <div className="text-center mb-6">
              <h2 className="text-xl text-white mb-2 leading-relaxed">
                فحص احترافي للسيارات
                <br />
                <span className="text-[#0ea1f0]">قبل الشراء</span>
              </h2>
              <p className="text-white/70 text-sm">
                راحة البال مع فحص شامل من خبراء معتمدين
              </p>
            </div>

            {/* Main CTA Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onSelectService}
              className="w-full bg-gradient-to-r from-[#0ea1f0] to-[#5282eb] text-white py-4 rounded-xl shadow-2xl shadow-[#0ea1f0]/50 transition-all flex items-center justify-center gap-3 group mb-6 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              <Car className="w-6 h-6 relative z-10" />
              <span className="text-lg font-medium relative z-10">ابدأ الفحص الآن</span>
            </motion.button>

            {/* Stats Dashboard */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-black/40 backdrop-blur-sm border border-[#0ea1f0]/30 rounded-xl p-3 text-center">
                <Clock className="w-5 h-5 text-[#0ea1f0] mx-auto mb-1" />
                <p className="text-2xl text-white font-bold font-mono">{pendingOrders.length}</p>
                <p className="text-[10px] text-white/60">منتظر</p>
              </div>
              <div className="bg-black/40 backdrop-blur-sm border border-yellow-500/30 rounded-xl p-3 text-center">
                <Gauge className="w-5 h-5 text-yellow-400 mx-auto mb-1" />
                <p className="text-2xl text-white font-bold font-mono">{inProgressOrders.length}</p>
                <p className="text-[10px] text-white/60">جاري</p>
              </div>
              <div className="bg-black/40 backdrop-blur-sm border border-green-500/30 rounded-xl p-3 text-center">
                <CheckCircle2 className="w-5 h-5 text-green-400 mx-auto mb-1" />
                <p className="text-2xl text-white font-bold font-mono">{orders.length}</p>
                <p className="text-[10px] text-white/60">الكل</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between mb-4 px-2">
            <h3 className="text-white font-bold flex items-center gap-2">
              <div className="w-1 h-5 bg-[#0ea1f0] rounded"></div>
              خدماتنا
            </h3>
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 bg-[#0ea1f0] rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-[#5282eb] rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-[#38657d] rounded-full"></div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* Service 1 */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative bg-gradient-to-br from-[#0ea1f0]/20 to-[#5282eb]/20 backdrop-blur-xl border border-[#0ea1f0]/30 rounded-2xl p-4 overflow-hidden group cursor-pointer"
              onClick={onSelectService}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#0ea1f0]/0 to-[#0ea1f0]/30 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute top-2 left-2 w-6 h-6 border-t border-l border-[#0ea1f0]/50 rounded-tl-lg"></div>
              
              <div className="relative z-10">
                <div className="w-12 h-12 bg-[#0ea1f0]/30 rounded-xl flex items-center justify-center mb-3 group-hover:bg-[#0ea1f0]/50 transition-colors">
                  <Search className="w-6 h-6 text-[#0ea1f0]" />
                </div>
                <h4 className="text-white font-medium text-sm mb-1">فحص شامل</h4>
                <p className="text-white/50 text-xs">قبل الشراء</p>
              </div>
            </motion.div>

            {/* Service 2 */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative bg-gradient-to-br from-[#5282eb]/20 to-[#38657d]/20 backdrop-blur-xl border border-[#5282eb]/30 rounded-2xl p-4 overflow-hidden group cursor-pointer"
              onClick={onSelectService}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#5282eb]/0 to-[#5282eb]/30 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute top-2 left-2 w-6 h-6 border-t border-l border-[#5282eb]/50 rounded-tl-lg"></div>
              
              <div className="relative z-10">
                <div className="w-12 h-12 bg-[#5282eb]/30 rounded-xl flex items-center justify-center mb-3 group-hover:bg-[#5282eb]/50 transition-colors">
                  <Wrench className="w-6 h-6 text-[#5282eb]" />
                </div>
                <h4 className="text-white font-medium text-sm mb-1">فحص ميكانيكي</h4>
                <p className="text-white/50 text-xs">متقدم</p>
              </div>
            </motion.div>

            {/* Service 3 */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative bg-gradient-to-br from-[#38657d]/20 to-[#0ea1f0]/20 backdrop-blur-xl border border-[#38657d]/30 rounded-2xl p-4 overflow-hidden group cursor-pointer"
              onClick={onSelectService}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#38657d]/0 to-[#38657d]/30 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute top-2 left-2 w-6 h-6 border-t border-l border-[#38657d]/50 rounded-tl-lg"></div>
              
              <div className="relative z-10">
                <div className="w-12 h-12 bg-[#38657d]/30 rounded-xl flex items-center justify-center mb-3 group-hover:bg-[#38657d]/50 transition-colors">
                  <Zap className="w-6 h-6 text-[#38657d]" />
                </div>
                <h4 className="text-white font-medium text-sm mb-1">فحص كهربائي</h4>
                <p className="text-white/50 text-xs">وإلكتروني</p>
              </div>
            </motion.div>

            {/* Service 4 */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative bg-gradient-to-br from-[#0ea1f0]/20 to-[#38657d]/20 backdrop-blur-xl border border-[#0ea1f0]/30 rounded-2xl p-4 overflow-hidden group cursor-pointer"
              onClick={onSelectService}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#0ea1f0]/0 to-[#0ea1f0]/30 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute top-2 left-2 w-6 h-6 border-t border-l border-[#0ea1f0]/50 rounded-tl-lg"></div>
              
              <div className="relative z-10">
                <div className="w-12 h-12 bg-[#0ea1f0]/30 rounded-xl flex items-center justify-center mb-3 group-hover:bg-[#0ea1f0]/50 transition-colors">
                  <Shield className="w-6 h-6 text-[#0ea1f0]" />
                </div>
                <h4 className="text-white font-medium text-sm mb-1">فحص الهيكل</h4>
                <p className="text-white/50 text-xs">والبودي</p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Quick Access Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden"
        >
          <button
            onClick={onViewHistory}
            className="w-full flex items-center gap-3 p-4 hover:bg-[#0ea1f0]/10 transition-all border-b border-white/5 group"
          >
            <div className="w-10 h-10 bg-[#0ea1f0]/20 rounded-lg flex items-center justify-center group-hover:bg-[#0ea1f0]/40 transition-colors">
              <FileCheck className="w-5 h-5 text-[#0ea1f0]" />
            </div>
            <div className="flex-1 text-right">
              <h4 className="text-white text-sm font-medium">حجوزاتي</h4>
              <p className="text-white/50 text-xs">{orders.length} فحص مسجل</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#0ea1f0] font-mono text-sm">{pendingOrders.length}</span>
              <div className="w-2 h-2 bg-[#0ea1f0] rounded-full animate-pulse"></div>
            </div>
          </button>

          <button
            onClick={onSelectService}
            className="w-full flex items-center gap-3 p-4 hover:bg-[#5282eb]/10 transition-all group"
          >
            <div className="w-10 h-10 bg-[#5282eb]/20 rounded-lg flex items-center justify-center group-hover:bg-[#5282eb]/40 transition-colors">
              <Award className="w-5 h-5 text-[#5282eb]" />
            </div>
            <div className="flex-1 text-right">
              <h4 className="text-white text-sm font-medium">تقرير تفصيلي</h4>
              <p className="text-white/50 text-xs">تقييم وحالة كاملة</p>
            </div>
            <TrendingUp className="w-4 h-4 text-[#5282eb]" />
          </button>
        </motion.div>

        {/* System Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-6 text-center"
        >
          <div className="flex items-center justify-center gap-2 text-white/30 text-xs font-mono">
            <span>SYSTEM v1.0.0</span>
            <div className="w-1 h-1 bg-white/30 rounded-full"></div>
            <span>ESTABRAK</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
