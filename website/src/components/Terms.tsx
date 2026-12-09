import { ChevronRight, FileText, CheckCircle, AlertCircle, Shield, Clock, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
  const terms = [
    {
      icon: CheckCircle,
      title: 'قبول الشروط',
      content: 'باستخدام خدمات AL ESTABRAK ENTREPRISES، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من هذه الشروط، يرجى عدم استخدام خدماتنا.',
      color: '#0ea1f0'
    },
    {
      icon: Shield,
      title: 'استخدام الخدمات',
      content: 'يجب استخدام خدماتنا للأغراض المشروعة فقط. يجب تقديم معلومات دقيقة وصحيحة عند حجز خدمة الفحص. نحتفظ بالحق في رفض تقديم الخدمة إذا تبين عدم صحة المعلومات.',
      color: '#5282eb'
    },
    {
      icon: Clock,
      title: 'الحجز والإلغاء',
      content: 'يتم تأكيد الحجوزات فوراً عبر التطبيق. يمكن إلغاء أو تعديل الحجز قبل 24 ساعة من الموعد المحدد دون رسوم. الإلغاء المتأخر قد يخضع لرسوم إلغاء بنسبة 30% من قيمة الخدمة.',
      color: '#38657d'
    },
    {
      icon: FileText,
      title: 'التقارير والضمان',
      content: 'نقدم تقارير فحص شاملة ودقيقة بناءً على الفحص المرئي واختبار الأجهزة. التقرير يعكس حالة السيارة وقت الفحص. لا نتحمل مسؤولية الأعطال المستقبلية أو العيوب المخفية غير القابلة للكشف.',
      color: '#0ea1f0'
    },
    {
      icon: AlertCircle,
      title: 'المسؤولية',
      content: 'نلتزم بتقديم خدمة فحص احترافية بأقصى درجات الدقة. ومع ذلك، فإن مسؤوليتنا تقتصر على قيمة خدمة الفحص المدفوعة. ننصح بإجراء فحوصات إضافية عند الضرورة.',
      color: '#5282eb'
    },
    {
      icon: Shield,
      title: 'الدفع والأسعار',
      content: 'الأسعار المعروضة شاملة ضريبة القيمة المضافة 15%. الدفع نقداً فقط بعد الانتهاء من الفحص وتسليم التقرير. نحتفظ بالحق في تعديل الأسعار مع إشعار مسبق.',
      color: '#38657d'
    }
  ];

  return (
    <div className="min-h-screen bg-black pb-24 overflow-hidden" dir="rtl">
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
            <span className="text-[#0ea1f0] text-xs font-mono">TERMS & CONDITIONS</span>
          </div>
          <div className="flex gap-2">
            <div className="w-2 h-2 bg-[#0ea1f0] rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-[#5282eb] rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-[#38657d] rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-br from-[#0ea1f0]/20 via-[#5282eb]/20 to-[#38657d]/20 backdrop-blur-2xl border-2 border-[#0ea1f0]/30 rounded-2xl p-6 mb-6 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#0ea1f0]/0 via-[#0ea1f0]/20 to-[#0ea1f0]/0 animate-pulse"></div>
          <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-[#0ea1f0]/50 rounded-tr-lg"></div>
          <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-[#0ea1f0]/50 rounded-bl-lg"></div>

          <div className="relative z-10">
            <button
              onClick={onBack}
              className="mb-4 text-[#0ea1f0] hover:text-white flex items-center gap-2 transition-colors bg-black/40 backdrop-blur-sm px-4 py-2 rounded-xl border border-[#0ea1f0]/30"
            >
              <ChevronRight className="w-5 h-5" />
              <span className="font-mono text-sm">BACK</span>
            </button>

            <div className="flex items-center gap-4">
              <motion.div
                animate={{ 
                  boxShadow: ['0 0 20px rgba(14, 161, 240, 0.5)', '0 0 40px rgba(14, 161, 240, 0.8)', '0 0 20px rgba(14, 161, 240, 0.5)']
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-14 h-14 bg-gradient-to-br from-[#0ea1f0] to-[#5282eb] rounded-xl flex items-center justify-center border-2 border-[#0ea1f0]/50"
              >
                <FileText className="w-7 h-7 text-white" />
              </motion.div>
              <div>
                <h1 className="text-xl text-white font-bold">الشروط والأحكام</h1>
                <p className="text-[#0ea1f0] text-sm font-mono">TERMS OF SERVICE</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-md mx-auto mb-6"
        >
          <div className="bg-gradient-to-br from-[#0ea1f0]/10 to-[#5282eb]/10 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-white/10">
            <div className="flex items-center gap-2 mb-3">
              <FileText className="w-5 h-5 text-[#0ea1f0]" />
              <h2 className="text-white font-bold">شروط الاستخدام</h2>
              <Zap className="w-4 h-4 text-[#0ea1f0]" />
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              تحكم هذه الشروط والأحكام استخدامك لخدمات فحص السيارات المقدمة من AL ESTABRAK ENTREPRISES. يرجى قراءة هذه الشروط بعناية قبل استخدام خدماتنا.
            </p>
            <p className="text-xs text-[#0ea1f0] mt-3 font-mono">LEGAL • BINDING • AGREEMENT</p>
          </div>
        </motion.div>

        {/* Terms Sections */}
        <div className="max-w-md mx-auto space-y-4">
          {terms.map((term, index) => {
            const Icon = term.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + (index * 0.1) }}
                className="bg-gradient-to-br from-[#0ea1f0]/10 to-[#5282eb]/10 backdrop-blur-xl rounded-2xl p-5 shadow-2xl border border-white/10"
              >
                <div className="flex items-start gap-4">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ 
                      backgroundColor: `${term.color}20`,
                      border: `1px solid ${term.color}50`
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: term.color }} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-white/50 text-xs font-mono">#{index + 1}</span>
                      <h3 className="text-white font-bold flex items-center gap-2">
                        {term.title}
                        <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: term.color }}></div>
                      </h3>
                    </div>
                    <p className="text-white/70 text-sm leading-relaxed">
                      {term.content}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Important Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="max-w-md mx-auto mt-6"
        >
          <div className="bg-black/40 backdrop-blur-xl border border-yellow-500/30 rounded-2xl p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-yellow-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <h3 className="text-yellow-400 font-bold mb-2 flex items-center gap-2">
                  إشعار مهم
                  <Zap className="w-4 h-4" />
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  هذه الشروط قابلة للتعديل في أي وقت. استمرارك في استخدام خدماتنا بعد التعديلات يعني موافقتك على الشروط المحدثة. نوصي بمراجعة هذه الصفحة بشكل دوري.
                </p>
                <p className="text-xs text-yellow-400 mt-2 font-mono">IMPORTANT • READ CAREFULLY</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="max-w-md mx-auto mt-4"
        >
          <div className="bg-gradient-to-r from-[#0ea1f0]/10 to-[#5282eb]/10 backdrop-blur-xl border border-[#0ea1f0]/20 rounded-2xl p-4">
            <p className="text-white/80 text-sm text-center mb-2">
              لديك استفسارات حول الشروط والأحكام؟
            </p>
            <p className="text-[#0ea1f0] text-sm text-center font-mono">
              info@alestabrakentreprises.shop
            </p>
            <p className="text-xs text-white/50 mt-2 text-center">
              آخر تحديث: 27 فبراير 2026
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}