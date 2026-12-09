import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ChevronLeft, Star, Download, CheckCircle, MessageCircle, Newspaper, Shield, Zap, Clock, Award, Users, TrendingUp } from 'lucide-react';
import logo from 'figma:asset/280d1253184174579f0e4cf06f66c506cef3aae0.png';

export function LandingPage() {
  const testimonials = [
    {
      name: 'أحمد المالكي',
      rating: 5,
      comment: 'خدمة ممتازة! فحصوا سيارتي بشكل شامل واكتشفوا مشاكل لم أكن أعلم بها. وفروا علي الكثير من المال.',
      date: '2026-02-28',
      car: 'تويوتا كامري 2022'
    },
    {
      name: 'فاطمة السعيد',
      rating: 5,
      comment: 'احترافية عالية وسرعة في الإنجاز. التقرير كان مفصل جداً مع صور واضحة. أنصح الجميع بالخدمة قبل شراء أي سيارة مستعملة.',
      date: '2026-02-25',
      car: 'هوندا أكورد 2021'
    },
    {
      name: 'محمد العتيبي',
      rating: 5,
      comment: 'خدمة تستحق التقييم الكامل. الفني كان محترف جداً وشرح لي كل شيء بالتفصيل. سعر مناسب مقابل الجودة.',
      date: '2026-02-20',
      car: 'نيسان ألتيما 2023'
    },
    {
      name: 'سارة الدوسري',
      rating: 5,
      comment: 'ممتازين! اكتشفوا أن السيارة اللي كنت ناوية أشتريها فيها مشاكل كبيرة. شكراً لكم على الأمانة والمصداقية.',
      date: '2026-02-15',
      car: 'شيفروليه ماليبو 2020'
    },
    {
      name: 'خالد الغامدي',
      rating: 5,
      comment: 'أفضل قرار اتخذته قبل الشراء. التطبيق سهل والحجز سريع. الفحص كان دقيق والتقرير جاني بنفس اليوم.',
      date: '2026-02-10',
      car: 'لكزس ES 2022'
    },
    {
      name: 'نورة الحربي',
      rating: 5,
      comment: 'خدمة رائعة ومطمئنة. الفريق ودود ومحترف. اشتريت السيارة وأنا مرتاحة البال بعد الفحص الشامل.',
      date: '2026-02-05',
      car: 'هيونداي سوناتا 2021'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* Fixed Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-[#0ea1f0]/30"
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#0ea1f0] to-[#5282eb] rounded-xl flex items-center justify-center p-2">
              <img src={logo} alt="AL ESTABRAK" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="text-lg font-bold">AL ESTABRAK</h1>
              <p className="text-xs text-[#0ea1f0]">ENTREPRISES</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#services" className="hover:text-[#0ea1f0] transition-colors">الخدمات</a>
            <a href="#testimonials" className="hover:text-[#0ea1f0] transition-colors">آراء العملاء</a>
            <Link to="/blog" className="hover:text-[#0ea1f0] transition-colors flex items-center gap-2">
              <Newspaper className="w-4 h-4" />
              المدونة
            </Link>
            <a href="#contact" className="hover:text-[#0ea1f0] transition-colors">تواصل معنا</a>
            <Link
              to="/app"
              className="bg-gradient-to-r from-[#0ea1f0] to-[#5282eb] px-6 py-2 rounded-xl hover:shadow-lg hover:shadow-[#0ea1f0]/50 transition-all"
            >
              تسجيل الدخول
            </Link>
          </nav>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black"></div>
          <div className="absolute inset-0 opacity-10">
            <div className="h-full w-full" style={{
              backgroundImage: 'linear-gradient(#0ea1f0 1px, transparent 1px), linear-gradient(90deg, #0ea1f0 1px, transparent 1px)',
              backgroundSize: '50px 50px'
            }}></div>
          </div>
          <div className="absolute top-20 right-20 w-96 h-96 bg-[#0ea1f0] rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-pulse"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#5282eb] rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              animate={{ 
                boxShadow: ['0 0 20px rgba(14, 161, 240, 0.5)', '0 0 60px rgba(14, 161, 240, 0.8)', '0 0 20px rgba(14, 161, 240, 0.5)']
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block mb-8"
            >
              <div className="w-32 h-32 bg-gradient-to-br from-[#0ea1f0] to-[#5282eb] rounded-3xl flex items-center justify-center border-4 border-[#0ea1f0]/50 p-6">
                <img src={logo} alt="AL ESTABRAK" className="w-full h-full object-contain" />
              </div>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-[#0ea1f0] via-white to-[#5282eb] bg-clip-text text-transparent">
              AL ESTABRAK ENTREPRISES
            </h1>
            <p className="text-xl md:text-3xl text-white/90 mb-4">فحص السيارات قبل الشراء</p>
            <p className="text-lg text-white/70 mb-12 max-w-2xl mx-auto">
              خدمة احترافية لفحص السيارات المستعملة قبل الشراء. نوفر لك تقارير شاملة ودقيقة تساعدك على اتخاذ القرار الصحيح.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link
                to="/app"
                className="group bg-gradient-to-r from-[#0ea1f0] to-[#5282eb] px-8 py-4 rounded-xl text-lg font-bold hover:shadow-2xl hover:shadow-[#0ea1f0]/50 transition-all flex items-center gap-2"
              >
                ابدأ الآن
                <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </Link>
              <a
                href="#services"
                className="bg-white/10 backdrop-blur-sm px-8 py-4 rounded-xl text-lg font-bold hover:bg-white/20 transition-all border border-white/20"
              >
                اكتشف خدماتنا
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-[#0ea1f0]/20 to-[#5282eb]/20 backdrop-blur-xl rounded-2xl p-6 border border-[#0ea1f0]/30"
              >
                <div className="text-4xl font-bold text-[#0ea1f0] mb-2">+5000</div>
                <div className="text-white/70">سيارة تم فحصها</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-br from-[#0ea1f0]/20 to-[#5282eb]/20 backdrop-blur-xl rounded-2xl p-6 border border-[#0ea1f0]/30"
              >
                <div className="text-4xl font-bold text-[#0ea1f0] mb-2">98%</div>
                <div className="text-white/70">رضا العملاء</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-gradient-to-br from-[#0ea1f0]/20 to-[#5282eb]/20 backdrop-blur-xl rounded-2xl p-6 border border-[#0ea1f0]/30"
              >
                <div className="text-4xl font-bold text-[#0ea1f0] mb-2">24/7</div>
                <div className="text-white/70">خدمة العملاء</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">خدماتنا المتميزة</h2>
            <p className="text-white/70 text-lg">نقدم مجموعة شاملة من خدمات الفحص الاحترافية</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Shield className="w-8 h-8" />,
                title: 'فحص شامل قبل الشراء',
                description: 'فحص كامل لجميع أجزاء السيارة مع تقرير مفصل بالحالة',
                price: '800 ريال',
                features: ['فحص المحرك', 'فحص الجير', 'فحص الكهرباء', 'فحص الهيكل']
              },
              {
                icon: <Zap className="w-8 h-8" />,
                title: 'فحص ميكانيكي متقدم',
                description: 'فحص متخصص للمحرك والجير والأنظمة الميكانيكية',
                price: '600 ريال',
                features: ['تشخيص المحرك', 'فحص الجير', 'نظام التعليق', 'نظام الفرامل']
              },
              {
                icon: <TrendingUp className="w-8 h-8" />,
                title: 'فحص كهربائي وإلكتروني',
                description: 'فحص شامل للأنظمة الكهربائية والإلكترونية',
                price: '500 ريال',
                features: ['كمبيوتر السيارة', 'ال��نظمة الإلكترونية', 'الأسلاك', 'البطارية']
              },
              {
                icon: <Award className="w-8 h-8" />,
                title: 'فحص الهيكل والبودي',
                description: 'فحص دقيق للهيكل والطلاء والصدمات',
                price: '400 ريال',
                features: ['كشف الصدمات', 'فحص الطلاء', 'قياس الهيكل', 'الصدأ']
              },
              {
                icon: <CheckCircle className="w-8 h-8" />,
                title: 'تقرير الحالة والتقييم',
                description: 'تقرير شامل مع تقييم السعر المناسب',
                price: '1000 ريال',
                features: ['تقرير مفصل', 'تقييم السعر', 'توصيات', 'صور شاملة']
              },
              {
                icon: <Clock className="w-8 h-8" />,
                title: 'فحص سريع',
                description: 'فحص سريع للمكونات الأساسية في 30 دقيقة',
                price: '300 ريال',
                features: ['فحص سريع', 'تقرير فوري', 'مكونات أساسية', 'توفير الوقت']
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-[#0ea1f0]/20 to-[#5282eb]/20 backdrop-blur-xl rounded-2xl p-6 border border-[#0ea1f0]/30 hover:border-[#0ea1f0]/60 transition-all group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#0ea1f0] to-[#5282eb] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                <p className="text-white/70 mb-4">{service.description}</p>
                <div className="text-3xl font-bold text-[#0ea1f0] mb-4">{service.price}</div>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-white/80">
                      <CheckCircle className="w-4 h-4 text-[#0ea1f0]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 bg-gradient-to-b from-black to-[#0ea1f0]/10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">آراء عملائنا</h2>
            <p className="text-white/70 text-lg">ثقة عملائنا هي أولويتنا</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-[#0ea1f0]/20 to-[#5282eb]/20 backdrop-blur-xl rounded-2xl p-6 border border-[#0ea1f0]/30"
              >
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-white/90 mb-4 leading-relaxed">{testimonial.comment}</p>
                <div className="border-t border-white/20 pt-4">
                  <p className="font-bold text-[#0ea1f0]">{testimonial.name}</p>
                  <p className="text-white/60 text-sm">{testimonial.car}</p>
                  <p className="text-white/40 text-xs mt-1">{testimonial.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#0ea1f0]/30 to-[#5282eb]/30 backdrop-blur-xl rounded-3xl p-12 border-2 border-[#0ea1f0]/50 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#0ea1f0]/0 via-[#0ea1f0]/20 to-[#0ea1f0]/0 animate-pulse"></div>
            <div className="relative z-10">
              <Download className="w-16 h-16 mx-auto mb-6 text-[#0ea1f0]" />
              <h2 className="text-4xl font-bold mb-4">حمّل التطبيق الآن</h2>
              <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
                احصل على تج��بة أفضل وأسرع مع تطبيقنا على جوالك. احجز، تتبع، واستلم تقاريرك في أي وقت ومن أي مكان.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="#"
                  className="bg-black hover:bg-black/80 px-8 py-4 rounded-xl flex items-center gap-3 transition-all border border-white/20"
                >
                  <Download className="w-6 h-6" />
                  <div className="text-right">
                    <div className="text-xs text-white/60">متوفر على</div>
                    <div className="font-bold">App Store</div>
                  </div>
                </a>
                <a
                  href="#"
                  className="bg-black hover:bg-black/80 px-8 py-4 rounded-xl flex items-center gap-3 transition-all border border-white/20"
                >
                  <Download className="w-6 h-6" />
                  <div className="text-right">
                    <div className="text-xs text-white/60">متوفر على</div>
                    <div className="font-bold">Google Play</div>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-b from-[#0ea1f0]/10 to-black">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <MessageCircle className="w-16 h-16 mx-auto mb-6 text-[#0ea1f0]" />
            <h2 className="text-4xl font-bold mb-4">تواصل معنا</h2>
            <p className="text-white/70 text-lg">نحن هنا للإجابة على جميع استفساراتك</p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#0ea1f0]/20 to-[#5282eb]/20 backdrop-blur-xl rounded-2xl p-8 border border-[#0ea1f0]/30 space-y-6"
          >
            <div>
              <label className="block text-white/90 mb-2">الاسم</label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-black/40 border-2 border-white/20 rounded-xl focus:outline-none focus:border-[#0ea1f0] transition-colors text-white"
                placeholder="أدخل اسمك"
              />
            </div>
            <div>
              <label className="block text-white/90 mb-2">البريد الإلكتروني</label>
              <input
                type="email"
                className="w-full px-4 py-3 bg-black/40 border-2 border-white/20 rounded-xl focus:outline-none focus:border-[#0ea1f0] transition-colors text-white"
                placeholder="example@email.com"
              />
            </div>
            <div>
              <label className="block text-white/90 mb-2">رقم الجوال</label>
              <input
                type="tel"
                className="w-full px-4 py-3 bg-black/40 border-2 border-white/20 rounded-xl focus:outline-none focus:border-[#0ea1f0] transition-colors text-white"
                placeholder="05xxxxxxxx"
              />
            </div>
            <div>
              <label className="block text-white/90 mb-2">الرسالة</label>
              <textarea
                rows={5}
                className="w-full px-4 py-3 bg-black/40 border-2 border-white/20 rounded-xl focus:outline-none focus:border-[#0ea1f0] transition-colors text-white resize-none"
                placeholder="اكتب رسالتك هنا..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#0ea1f0] to-[#5282eb] py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-[#0ea1f0]/50 transition-all"
            >
              إرسال الرسالة
            </button>
          </motion.form>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Newspaper className="w-16 h-16 mx-auto mb-6 text-[#0ea1f0]" />
            <h2 className="text-4xl font-bold mb-4">مدونتنا التقنية</h2>
            <p className="text-white/70 text-lg mb-6">مقالات متخصصة في البرمجة وتطوير التطبيقات</p>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#0ea1f0] to-[#5282eb] px-8 py-3 rounded-xl hover:shadow-lg hover:shadow-[#0ea1f0]/50 transition-all"
            >
              اقرأ المزيد
              <ChevronLeft className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-b from-black to-[#0ea1f0]/20 border-t border-[#0ea1f0]/30 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#0ea1f0] to-[#5282eb] rounded-xl flex items-center justify-center p-2">
                  <img src={logo} alt="AL ESTABRAK" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h3 className="font-bold">AL ESTABRAK</h3>
                  <p className="text-xs text-[#0ea1f0]">ENTREPRISES</p>
                </div>
              </div>
              <p className="text-white/60 text-sm">
                خدمة احترافية لفحص السيارات قبل الشراء
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-white/60">
                <li><a href="#services" className="hover:text-[#0ea1f0] transition-colors">الخدمات</a></li>
                <li><a href="#testimonials" className="hover:text-[#0ea1f0] transition-colors">آراء العملاء</a></li>
                <li><Link to="/blog" className="hover:text-[#0ea1f0] transition-colors">المدونة</Link></li>
                <li><a href="#contact" className="hover:text-[#0ea1f0] transition-colors">تواصل معنا</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">تواصل معنا</h4>
              <ul className="space-y-2 text-white/60 text-sm">
                <li>البريد: info@alestabrakentreprises.shop</li>
                <li>الجوال: +966 50 123 4567</li>
                <li>العنوان: الرياض، المملكة العربية السعودية</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">تطوير التطبيق</h4>
              <p className="text-white/60 text-sm mb-2">تم تطوير هذا التطبيق بواسطة</p>
              <a
                href="https://hoskadev.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-gradient-to-r from-[#0ea1f0] to-[#5282eb] px-4 py-2 rounded-lg hover:shadow-lg hover:shadow-[#0ea1f0]/50 transition-all font-bold"
              >
                Hoska Dev
              </a>
              <p className="text-white/60 text-xs mt-2">
                شركة متخصصة في تطوير التطبيقات والحلول التقنية
              </p>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8 text-center text-white/60 text-sm">
            <p>© 2026 AL ESTABRAK ENTREPRISES. جميع الحقوق محفوظة.</p>
            <p className="mt-2">
              Powered by{' '}
              <a
                href="https://hoskadev.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0ea1f0] hover:text-white transition-colors"
              >
                Hoska Dev
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
