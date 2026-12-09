import { ChevronRight, Search, Wrench, Zap, Shield, FileCheck } from 'lucide-react';
import { motion } from 'motion/react';
import logo from 'figma:asset/280d1253184174579f0e4cf06f66c506cef3aae0.png';

export interface Service {
  id: ServiceType;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  name: string;
  description: string;
  details: string;
  price: string;
  color: string;
  isSpecial?: boolean;
}

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services: Service[] = [
    {
      id: 'comprehensive-inspection' as ServiceType,
      icon: Search,
      name: 'فحص شامل قبل الشراء',
      description: 'فحص كامل ومتكامل للسيارة',
      details: 'فحص المحرك، الجير، الكهرباء، الهيكل، والدهان',
      price: 'من 800',
      color: '#0ea1f0'
    },
    {
      id: 'mechanical-inspection' as ServiceType,
      icon: Wrench,
      name: 'فحص ميكانيكي متقدم',
      description: 'فحص المحرك والجير والمحاور',
      details: 'فحص المحرك، الجير، نظام التبريد، التعليق',
      price: 'من 600',
      color: '#5282eb'
    },
    {
      id: 'electrical-inspection' as ServiceType,
      icon: Zap,
      name: 'فحص كهربائي وإلكتروني',
      description: 'فحص الأنظمة الإلكترونية والكمبيوتر',
      details: 'فحص الكمبيوتر، البطارية، الأسلاك، الأنظمة الذكية',
      price: 'من 500',
      color: '#38657d'
    },
    {
      id: 'body-inspection' as ServiceType,
      icon: Shield,
      name: 'فحص الهيكل والبودي',
      description: 'فحص الشاسيه والدهان والصدمات',
      details: 'فحص الصدمات، الدهان، التآكل، اختبار السماكة',
      price: 'من 400',
      color: '#0ea1f0'
    },
    {
      id: 'evaluation-report' as ServiceType,
      icon: FileCheck,
      name: 'تقرير الحالة والتقييم',
      description: 'تقرير شامل مع التوصيات والصور',
      details: 'تقرير مفصل، تقييم السعر، توصيات الصيانة، صور توضيحية',
      price: 'من 1000',
      color: '#5282eb',
      isSpecial: true
    }
  ];

  return (
    <div className="min-h-screen bg-black pb-24 overflow-hidden" dir="rtl">
      {/* Dashboard Background */}
      <div className="fixed inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1589898424451-21e24dcb143c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvbW90aXZlJTIwdGVjaG5vbG9neSUyMGRpZ2l0YWx8ZW58MXx8fHwxNzcyMjA5MDUxfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="automotive tech"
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
            <span className="text-[#0ea1f0] text-xs font-mono">SERVICE SELECTION</span>
          </div>
          <div className="flex gap-2">
            <div className="w-2 h-2 bg-[#0ea1f0] rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-[#5282eb] rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-[#38657d] rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </motion.div>

        {/* Header Panel */}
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

          <div className="relative z-10 flex items-center gap-4">
            <motion.div
              animate={{ 
                boxShadow: ['0 0 20px rgba(14, 161, 240, 0.5)', '0 0 40px rgba(14, 161, 240, 0.8)', '0 0 20px rgba(14, 161, 240, 0.5)']
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-14 h-14 bg-gradient-to-br from-[#0ea1f0] to-[#5282eb] rounded-xl flex items-center justify-center border-2 border-[#0ea1f0]/50 p-3"
            >
              <img src={logo} alt="AL ESTABRAK" className="w-full h-full object-contain" />
            </motion.div>
            <div>
              <h1 className="text-xl text-white font-bold">اختر نوع الفحص</h1>
              <p className="text-sm text-[#0ea1f0] font-mono">SELECT SERVICE TYPE</p>
            </div>
          </div>
        </motion.div>

        {/* Services Grid */}
        <div className="space-y-4 max-w-md mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onSelectService(service.id)}
                  className={`w-full relative bg-gradient-to-br ${
                    service.isSpecial 
                      ? 'from-[#0ea1f0]/30 to-[#5282eb]/30 border-2' 
                      : 'from-[#0ea1f0]/20 to-[#5282eb]/20'
                  } backdrop-blur-xl border border-white/20 rounded-2xl p-5 overflow-hidden group text-right`}
                >
                  {/* Hover Glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0ea1f0]/0 to-[#0ea1f0]/30 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  {/* Corner Accent */}
                  <div className="absolute top-2 left-2 w-6 h-6 border-t border-l opacity-50 rounded-tl-lg" style={{ borderColor: service.color }}></div>
                  
                  {service.isSpecial && (
                    <div className="absolute top-3 left-3">
                      <div className="bg-gradient-to-r from-[#0ea1f0] to-[#5282eb] text-white text-[10px] font-bold px-2 py-1 rounded-full">
                        PREMIUM
                      </div>
                    </div>
                  )}

                  <div className="relative z-10 flex items-start gap-4">
                    {/* Icon */}
                    <div 
                      className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                      style={{ 
                        backgroundColor: `${service.color}30`,
                        border: `1px solid ${service.color}50`
                      }}
                    >
                      <Icon className="w-7 h-7" style={{ color: service.color }} />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-white font-bold text-lg mb-1">{service.name}</h3>
                      <p className="text-white/70 text-sm mb-2">{service.description}</p>
                      <p className="text-white/50 text-xs mb-3">{service.details}</p>
                      
                      {/* Price Bar */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: service.color }}></div>
                          <span className="text-xs text-white/60 font-mono">AVAILABLE</span>
                        </div>
                        <div 
                          className="px-3 py-1 rounded-lg text-sm font-bold"
                          style={{ 
                            backgroundColor: `${service.color}20`,
                            color: service.color
                          }}
                        >
                          {service.price} ر.س
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Line Indicator */}
                  <div 
                    className="absolute bottom-0 right-0 h-1 w-0 group-hover:w-full transition-all duration-500 rounded-br-2xl"
                    style={{ backgroundColor: service.color }}
                  ></div>
                </motion.button>
              </motion.div>
            );
          })}
        </div>

        {/* Info Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-6 bg-black/40 backdrop-blur-xl border border-[#0ea1f0]/20 rounded-2xl p-4 max-w-md mx-auto"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#0ea1f0]/20 rounded-lg flex items-center justify-center">
              <span className="text-lg">💡</span>
            </div>
            <div className="flex-1">
              <p className="text-white text-sm">جميع الأسعار شاملة الضريبة</p>
              <p className="text-white/50 text-xs font-mono">VAT INCLUDED</p>
            </div>
          </div>
        </motion.div>

        {/* System Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-6 text-center"
        >
          <div className="flex items-center justify-center gap-2 text-white/30 text-xs font-mono">
            <span>ESTABRAK SERVICES</span>
            <div className="w-1 h-1 bg-white/30 rounded-full"></div>
            <span>v1.0.0</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}