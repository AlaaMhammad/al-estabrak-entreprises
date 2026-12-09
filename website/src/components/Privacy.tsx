import { ChevronRight, Shield, Eye, Lock, UserCheck, Database, AlertCircle, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface PrivacyProps {
  onBack: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
  const sections = [
    {
      icon: Database,
      title: 'جمع المعلومات',
      content: 'نقوم بجمع المعلومات التي تقدمها لنا مباشرة عند استخدام خدماتنا، مثل الاسم، البريد الإلكتروني، رقم الهاتف، ومعلومات السيارة المراد فحصها.',
      color: '#0ea1f0'
    },
    {
      icon: Lock,
      title: 'حماية البيانات',
      content: 'نستخدم أحدث التقنيات الأمنية لحماية بياناتك الشخصية. جميع المعلومات مشفرة ومحفوظة بشكل آمن على خوادمنا المحمية.',
      color: '#5282eb'
    },
    {
      icon: Eye,
      title: 'استخدام المعلومات',
      content: 'نستخدم معلوماتك فقط لتقديم خدمات الفحص، التواصل معك، وتحسين جودة خدماتنا. لن نشارك معلوماتك مع أي طرف ثالث دون موافقتك.',
      color: '#38657d'
    },
    {
      icon: UserCheck,
      title: 'حقوقك',
      content: 'لديك الحق في الوصول إلى بياناتك، تعديلها، أو حذفها في أي وقت. يمكنك أيضاً طلب نسخة من جميع المعلومات التي نحتفظ بها عنك.',
      color: '#0ea1f0'
    },
    {
      icon: AlertCircle,
      title: 'ملفات الارتباط (Cookies)',
      content: 'نستخدم ملفات الارتباط لتحسين تجربتك وتذكر تفضيلاتك. يمكنك تعطيل ملفات الارتباط من إعدادات متصفحك.',
      color: '#5282eb'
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
            <span className="text-[#0ea1f0] text-xs font-mono">PRIVACY POLICY</span>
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
                <Shield className="w-7 h-7 text-white" />
              </motion.div>
              <div>
                <h1 className="text-xl text-white font-bold">سياسة الخصوصية</h1>
                <p className="text-[#0ea1f0] text-sm font-mono">PRIVACY POLICY</p>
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
              <Shield className="w-5 h-5 text-[#0ea1f0]" />
              <h2 className="text-white font-bold">التزامنا بخصوصيتك</h2>
              <Zap className="w-4 h-4 text-[#0ea1f0]" />
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              في AL ESTABRAK ENTREPRISES، نحن ملتزمون بحماية خصوصيتك وأمان بياناتك الشخصية. توضح هذه السياسة كيفية جمعنا واستخدامنا وحماية معلوماتك.
            </p>
            <p className="text-xs text-[#0ea1f0] mt-3 font-mono">SECURE • ENCRYPTED • PROTECTED</p>
          </div>
        </motion.div>

        {/* Sections */}
        <div className="max-w-md mx-auto space-y-4">
          {sections.map((section, index) => {
            const Icon = section.icon;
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
                      backgroundColor: `${section.color}20`,
                      border: `1px solid ${section.color}50`
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: section.color }} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-bold mb-2 flex items-center gap-2">
                      {section.title}
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: section.color }}></div>
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed">
                      {section.content}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="max-w-md mx-auto mt-6"
        >
          <div className="bg-black/40 backdrop-blur-xl border border-[#0ea1f0]/20 rounded-2xl p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-[#0ea1f0]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-5 h-5 text-[#0ea1f0]" />
              </div>
              <div>
                <h3 className="text-white font-bold mb-2 flex items-center gap-2">
                  تحديثات السياسة
                  <Zap className="w-4 h-4 text-[#0ea1f0]" />
                </h3>
                <p className="text-white/70 text-sm leading-relaxed mb-3">
                  قد نقوم بتحديث سياسة الخصوصية من وقت لآخر. سنقوم بإشعارك بأي تغييرات جوهرية عبر البريد الإلكتروني أو من خلال التطبيق.
                </p>
                <p className="text-xs text-white/60">
                  آخر تحديث: 27 فبراير 2026
                </p>
                <p className="text-xs text-[#0ea1f0] mt-2 font-mono">v1.0.0 • ESTABRAK SYSTEM</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact for Questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="max-w-md mx-auto mt-4"
        >
          <div className="bg-gradient-to-r from-[#0ea1f0]/10 to-[#5282eb]/10 backdrop-blur-xl border border-[#0ea1f0]/20 rounded-2xl p-4">
            <p className="text-white/80 text-sm text-center mb-2">
              لديك أسئلة حول سياسة الخصوصية؟
            </p>
            <p className="text-[#0ea1f0] text-sm text-center font-mono">
              info@alestabrakentreprises.shop
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}