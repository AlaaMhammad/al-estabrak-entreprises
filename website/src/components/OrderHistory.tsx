import { Order } from '../App';
import { MapPin, Calendar, Clock, DollarSign, Search, Wrench, Zap, Shield, FileCheck, RotateCcw, Activity } from 'lucide-react';
import { motion } from 'motion/react';

interface OrderHistoryProps {
  orders: Order[];
  onReorder: (order: Order) => void;
}

export function OrderHistory({ orders, onReorder }: OrderHistoryProps) {
  const getServiceIcon = (serviceType: string) => {
    switch (serviceType) {
      case 'comprehensive-inspection':
        return <Search className="w-5 h-5" />;
      case 'mechanical-inspection':
        return <Wrench className="w-5 h-5" />;
      case 'electrical-inspection':
        return <Zap className="w-5 h-5" />;
      case 'body-inspection':
        return <Shield className="w-5 h-5" />;
      case 'evaluation-report':
        return <FileCheck className="w-5 h-5" />;
      default:
        return <Search className="w-5 h-5" />;
    }
  };

  const getServiceName = (serviceType: string) => {
    switch (serviceType) {
      case 'comprehensive-inspection':
        return 'فحص شامل قبل الشراء';
      case 'mechanical-inspection':
        return 'فحص ميكانيكي متقدم';
      case 'electrical-inspection':
        return 'فحص كهربائي وإلكتروني';
      case 'body-inspection':
        return 'فحص الهيكل والبودي';
      case 'evaluation-report':
        return 'تقرير الحالة والتقييم';
      default:
        return 'فحص شامل';
    }
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'pending':
        return { 
          label: 'PENDING', 
          labelAr: 'قيد الانتظار',
          color: '#0ea1f0',
          bgColor: 'bg-[#0ea1f0]/20',
          borderColor: 'border-[#0ea1f0]/50'
        };
      case 'in-progress':
        return { 
          label: 'ACTIVE', 
          labelAr: 'جاري التنفيذ',
          color: '#fbbf24',
          bgColor: 'bg-yellow-500/20',
          borderColor: 'border-yellow-500/50'
        };
      case 'completed':
        return { 
          label: 'COMPLETE', 
          labelAr: 'مكتمل',
          color: '#10b981',
          bgColor: 'bg-green-500/20',
          borderColor: 'border-green-500/50'
        };
      case 'cancelled':
        return { 
          label: 'CANCELLED', 
          labelAr: 'ملغي',
          color: '#ef4444',
          bgColor: 'bg-red-500/20',
          borderColor: 'border-red-500/50'
        };
      default:
        return { 
          label: 'UNKNOWN', 
          labelAr: 'غير معروف',
          color: '#6b7280',
          bgColor: 'bg-gray-500/20',
          borderColor: 'border-gray-500/50'
        };
    }
  };

  const sortedOrders = [...orders].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return dateB.getTime() - dateA.getTime();
  });

  const pendingCount = orders.filter(o => o.status === 'pending').length;
  const activeCount = orders.filter(o => o.status === 'in-progress').length;
  const completedCount = orders.filter(o => o.status === 'completed').length;

  return (
    <div className="min-h-screen bg-black pb-24 overflow-hidden" dir="rtl">
      {/* Dashboard Background */}
      <div className="fixed inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1761044586074-0ac212b113cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBlbmdpbmUlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3MjIwOTA1Mnww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="engine tech"
          className="w-full h-full object-cover opacity-15"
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
            <span className="text-[#0ea1f0] text-xs font-mono">INSPECTION HISTORY</span>
          </div>
          <div className="flex gap-2">
            <div className="w-2 h-2 bg-[#0ea1f0] rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-[#5282eb] rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-[#38657d] rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </motion.div>

        {/* Header Dashboard */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-br from-[#0ea1f0]/20 via-[#5282eb]/20 to-[#38657d]/20 backdrop-blur-2xl border-2 border-[#0ea1f0]/30 rounded-2xl p-6 mb-6 overflow-hidden"
        >
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0ea1f0]/0 via-[#0ea1f0]/20 to-[#0ea1f0]/0 animate-pulse"></div>
          
          {/* Corner Decorations */}
          <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-[#0ea1f0]/50 rounded-tr-lg"></div>
          <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-[#0ea1f0]/50 rounded-bl-lg"></div>

          <div className="relative z-10">
            {/* Title */}
            <div className="flex items-center gap-4 mb-6">
              <motion.div
                animate={{ 
                  boxShadow: ['0 0 20px rgba(14, 161, 240, 0.5)', '0 0 40px rgba(14, 161, 240, 0.8)', '0 0 20px rgba(14, 161, 240, 0.5)']
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-14 h-14 bg-gradient-to-br from-[#0ea1f0] to-[#5282eb] rounded-xl flex items-center justify-center border-2 border-[#0ea1f0]/50"
              >
                <Activity className="w-7 h-7 text-white" />
              </motion.div>
              <div>
                <h1 className="text-xl text-white font-bold">سجل الفحوصات</h1>
                <p className="text-sm text-[#0ea1f0] font-mono">INSPECTION LOG</p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-black/40 backdrop-blur-sm border border-[#0ea1f0]/30 rounded-xl p-3 text-center">
                <Clock className="w-5 h-5 text-[#0ea1f0] mx-auto mb-1" />
                <p className="text-2xl text-white font-bold font-mono">{pendingCount}</p>
                <p className="text-[10px] text-white/60">منتظر</p>
              </div>
              <div className="bg-black/40 backdrop-blur-sm border border-yellow-500/30 rounded-xl p-3 text-center">
                <Activity className="w-5 h-5 text-yellow-400 mx-auto mb-1" />
                <p className="text-2xl text-white font-bold font-mono">{activeCount}</p>
                <p className="text-[10px] text-white/60">نشط</p>
              </div>
              <div className="bg-black/40 backdrop-blur-sm border border-green-500/30 rounded-xl p-3 text-center">
                <FileCheck className="w-5 h-5 text-green-400 mx-auto mb-1" />
                <p className="text-2xl text-white font-bold font-mono">{completedCount}</p>
                <p className="text-[10px] text-white/60">مكتمل</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Orders List */}
        {sortedOrders.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center"
          >
            <div className="w-20 h-20 bg-[#0ea1f0]/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileCheck className="w-10 h-10 text-[#0ea1f0]" />
            </div>
            <p className="text-white text-lg mb-2">لا توجد حجوزات</p>
            <p className="text-white/50 text-sm font-mono">NO RECORDS FOUND</p>
          </motion.div>
        ) : (
          <div className="space-y-3">
            {sortedOrders.map((order, index) => {
              const statusInfo = getStatusInfo(order.status);
              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative bg-gradient-to-br from-[#0ea1f0]/10 to-[#5282eb]/10 backdrop-blur-xl border border-white/10 rounded-2xl p-4 overflow-hidden group"
                >
                  {/* Hover Glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0ea1f0]/0 to-[#0ea1f0]/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  {/* Status Indicator Line */}
                  <div 
                    className="absolute right-0 top-0 bottom-0 w-1 rounded-r-2xl"
                    style={{ backgroundColor: statusInfo.color }}
                  ></div>

                  <div className="relative z-10">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-12 h-12 rounded-xl flex items-center justify-center"
                          style={{ 
                            backgroundColor: `${statusInfo.color}20`,
                            border: `1px solid ${statusInfo.color}50`
                          }}
                        >
                          <div style={{ color: statusInfo.color }}>
                            {getServiceIcon(order.serviceType)}
                          </div>
                        </div>
                        <div>
                          <h3 className="text-white font-medium text-sm">
                            {getServiceName(order.serviceType)}
                          </h3>
                          <p className="text-white/50 text-xs font-mono">#{order.id}</p>
                        </div>
                      </div>
                      
                      <div className={`px-2 py-1 rounded-lg ${statusInfo.bgColor} border ${statusInfo.borderColor}`}>
                        <p className="text-xs font-mono font-bold" style={{ color: statusInfo.color }}>
                          {statusInfo.label}
                        </p>
                      </div>
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-[#0ea1f0]" />
                        <span className="text-white/70 text-xs">{order.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#5282eb]" />
                        <span className="text-white/70 text-xs">{order.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#38657d]" />
                        <span className="text-white/70 text-xs">{order.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-[#0ea1f0]" />
                        <span className="text-white/70 text-xs">{order.price} ر.س</span>
                      </div>
                    </div>

                    {/* Action Button */}
                    {order.status === 'completed' && (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => onReorder(order)}
                        className="w-full bg-gradient-to-r from-[#0ea1f0]/20 to-[#5282eb]/20 border border-[#0ea1f0]/30 text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:from-[#0ea1f0]/30 hover:to-[#5282eb]/30 transition-all"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span className="text-sm font-medium">إعادة الحجز</span>
                      </motion.button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* System Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-6 text-center"
        >
          <div className="flex items-center justify-center gap-2 text-white/30 text-xs font-mono">
            <span>HISTORY LOG</span>
            <div className="w-1 h-1 bg-white/30 rounded-full"></div>
            <span>{orders.length} RECORDS</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
