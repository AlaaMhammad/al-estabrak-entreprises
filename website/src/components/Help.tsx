import { ChevronRight, Phone, MessageSquare, Mail, Globe, Clock, HelpCircle, Zap } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';
import logo from 'figma:asset/280d1253184174579f0e4cf06f66c506cef3aae0.png';

interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: 'كيف يمكنني حجز خدمة فحص السيارة؟',
      answer: 'يمكنك حجز خدمة الفحص بسهولة عن طريق اختيار نوع الفحص من الصفحة الرئيسية، ثم تعبئة معلومات السيارة واختيار الموعد المناسب. سيتم تأكيد الحجز فوراً.'
    },
    {
      question: 'ما هي مدة تنفيذ الفحص الشامل؟',
      answer: 'يستغرق الفحص الشامل للسيارة من 2-4 ساعات تقريباً حسب حالة السيارة ونوع الفحص. سنقوم بفحص جميع الأنظمة بدقة عالية.'
    },
    {
      question: 'ما هي طرق الدفع المتاحة؟',
      answer: 'حالياً نقبل الدفع نقداً بعد الانتهاء من الفحص وتسليم التقرير. جميع الأسعار المعروضة شاملة ضريبة القيمة المضافة 15%.'
    },
    {
      question: 'هل يمكنني إلغاء أو تعديل موعد الفحص؟',
      answer: 'نعم، يمكنك إلغاء أو تعديل الحجز قبل 24 ساعة من الموعد المحدد دون أي رسوم إضافية. للتعديل يرجى التواصل معنا عبر الهاتف أو البريد الإلكتروني.'
    },
    {
      question: 'هل تقدمون تقرير مفصل بعد الفحص؟',
      answer: 'نعم، نقدم تقرير شامل ومفصل يحتوي على حالة السيارة، نتائج الفحص، الصور التوضيحية، توصيات الصيانة، وتقييم السعر المناسب.'
    },
    {
      question: 'هل الفحص يشمل اختبار القيادة؟',
      answer: 'نعم، الفحص الشامل يشمل اختبار القيادة لفحص أداء المحرك، الجير، التعليق، والفرامل أثناء الحركة لضمان سلامة السيارة.'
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
            <span className="text-[#0ea1f0] text-xs font-mono">HELP & SUPPORT</span>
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
                <HelpCircle className="w-7 h-7 text-white" />
              </motion.div>
              <div>
                <h1 className="text-xl text-white font-bold">المساعدة والدعم</h1>
                <p className="text-[#0ea1f0] text-sm font-mono">SUPPORT CENTER</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Methods */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-md mx-auto mb-6"
        >
          <div className="bg-gradient-to-br from-[#0ea1f0]/10 to-[#5282eb]/10 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-white/10">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="w-5 h-5 text-[#0ea1f0]" />
              <h2 className="text-white font-bold">تواصل معنا</h2>
              <Zap className="w-4 h-4 text-[#0ea1f0]" />
            </div>

            <div className="space-y-3">
              <motion.a
                whileHover={{ scale: 1.02 }}
                href="tel:+966500000000"
                className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#0ea1f0]/20 to-[#5282eb]/20 backdrop-blur-sm rounded-xl border border-[#0ea1f0]/30 hover:border-[#0ea1f0]/50 transition-all"
              >
                <div className="w-12 h-12 bg-[#0ea1f0]/20 rounded-xl flex items-center justify-center">
                  <Phone className="w-6 h-6 text-[#0ea1f0]" />
                </div>
                <div>
                  <p className="text-xs text-white/60 font-mono">CALL US</p>
                  <p className="text-white font-medium">+966 50 000 0000</p>
                </div>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.02 }}
                href="mailto:info@alestabrakentreprises.shop"
                className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#5282eb]/20 to-[#38657d]/20 backdrop-blur-sm rounded-xl border border-[#5282eb]/30 hover:border-[#5282eb]/50 transition-all"
              >
                <div className="w-12 h-12 bg-[#5282eb]/20 rounded-xl flex items-center justify-center">
                  <Mail className="w-5 h-5 text-[#5282eb]" />
                </div>
                <div>
                  <p className="text-xs text-white/60 font-mono">EMAIL</p>
                  <p className="text-white font-medium text-sm">info@alestabrakentreprises.shop</p>
                </div>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.02 }}
                href="https://alestabrakentreprises.shop"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#38657d]/20 to-[#0ea1f0]/20 backdrop-blur-sm rounded-xl border border-[#38657d]/30 hover:border-[#38657d]/50 transition-all"
              >
                <div className="w-12 h-12 bg-[#38657d]/20 rounded-xl flex items-center justify-center">
                  <Globe className="w-5 h-5 text-[#38657d]" />
                </div>
                <div>
                  <p className="text-xs text-white/60 font-mono">WEBSITE</p>
                  <p className="text-white font-medium">alestabrakentreprises.shop</p>
                </div>
              </motion.a>

              <div className="flex items-center gap-4 p-4 bg-black/40 backdrop-blur-sm rounded-xl border border-white/10">
                <div className="w-12 h-12 bg-[#0ea1f0]/20 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-[#0ea1f0]" />
                </div>
                <div>
                  <p className="text-xs text-white/60 font-mono">WORKING HOURS</p>
                  <p className="text-white font-medium">السبت - الخميس: 8 ص - 8 م</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* FAQs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-md mx-auto mb-6"
        >
          <div className="bg-gradient-to-br from-[#0ea1f0]/10 to-[#5282eb]/10 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-white/10">
            <div className="flex items-center gap-2 mb-4">
              <HelpCircle className="w-5 h-5 text-[#0ea1f0]" />
              <h2 className="text-white font-bold">الأسئلة الشائعة</h2>
              <Zap className="w-4 h-4 text-[#0ea1f0]" />
            </div>

            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + (index * 0.1) }}
                  className="bg-black/40 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex items-center justify-between p-4 hover:bg-[#0ea1f0]/10 transition-colors"
                  >
                    <span className="text-right text-white font-medium text-sm">{faq.question}</span>
                    <ChevronRight 
                      className={`w-5 h-5 text-[#0ea1f0] transform transition-transform flex-shrink-0 mr-2 ${
                        openFaq === index ? 'rotate-90' : ''
                      }`}
                    />
                  </button>
                  {openFaq === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-4 pb-4 text-white/70 text-sm leading-relaxed border-t border-white/10 pt-3"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Service Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="max-w-md mx-auto"
        >
          <div className="bg-black/40 backdrop-blur-xl border border-[#0ea1f0]/20 rounded-2xl p-6">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#0ea1f0] to-[#5282eb] rounded-xl flex items-center justify-center flex-shrink-0 p-2">
                <img src={logo} alt="AL ESTABRAK" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="text-white font-bold mb-2 flex items-center gap-2">
                  AL ESTABRAK ENTREPRISES
                  <Zap className="w-4 h-4 text-[#0ea1f0]" />
                </h3>
                <p className="text-sm text-white/70 leading-relaxed mb-3">
                  نحن متخصصون في فحص السيارات قبل الشراء بأحدث الأجهزة والتقنيات. فريقنا من الفنيين المعتمدين جاهز لخدمتك.
                </p>
                <ul className="space-y-2 text-sm text-white/80">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-[#0ea1f0] rounded-full"></div>
                    فحص احترافي بأحدث الأجهزة
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-[#5282eb] rounded-full"></div>
                    تقرير شامل مع الصور والتوصيات
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-[#38657d] rounded-full"></div>
                    أسعار تنافسية وخدمة سريعة
                  </li>
                </ul>
                <p className="text-xs text-[#0ea1f0] mt-3 font-mono">PROFESSIONAL • CERTIFIED • TRUSTED</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}