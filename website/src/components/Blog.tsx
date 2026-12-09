import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ChevronRight, Clock, User as UserIcon, Calendar, ChevronLeft } from 'lucide-react';
import logo from 'figma:asset/280d1253184174579f0e4cf06f66c506cef3aae0.png';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  readTime: string;
  category: string;
}

const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'دليل شامل لبناء تطبيقات فحص السيارات باستخدام React و TypeScript',
    excerpt: 'تعلم كيفية بناء تطبيق احترافي لفحص السيارات باستخدام أحدث التقنيات. في هذا المقال الشامل، سنستعرض جميع الخطوات من البداية حتى النهاية، مع أمثلة عملية وأفضل الممارسات.',
    date: '2026-03-01',
    author: 'فريق Hoska Dev',
    readTime: '15 دقيقة',
    category: 'تطوير تطبيقات'
  },
  {
    id: '2',
    title: 'كيف تطور تطبيقات الموبايل الاحترافية: من الفكرة إلى الإطلاق',
    excerpt: 'رحلة كاملة في عالم تطوير تطبيقات الموبايل. سنشارك معك خبرة Hoska Dev في تطوير التطبيقات الناجحة، من مرحلة التخطيط وحتى الإطلاق والتسويق.',
    date: '2026-02-28',
    author: 'فريق Hoska Dev',
    readTime: '12 دقيقة',
    category: 'تطوير موبايل'
  },
  {
    id: '3',
    title: 'أفضل الممارسات في تطوير تطبيقات الخدمات باستخدام التقنيات الحديثة',
    excerpt: 'اكتشف كيف تبني تطبيقات خدمات قابلة للتوسع والصيانة. نصائح وتوجيهات من خبراء Hoska Dev لضمان نجاح مشروعك التقني.',
    date: '2026-02-25',
    author: 'فريق Hoska Dev',
    readTime: '18 دقيقة',
    category: 'أفضل الممارسات'
  }
];

export function Blog() {
  return (
    <div className="min-h-screen bg-black text-white" dir="rtl">
      {/* Fixed Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-[#0ea1f0]/30"
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#0ea1f0] to-[#5282eb] rounded-xl flex items-center justify-center p-2">
              <img src={logo} alt="AL ESTABRAK" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="text-lg font-bold">AL ESTABRAK</h1>
              <p className="text-xs text-[#0ea1f0]">ENTREPRISES</p>
            </div>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/" className="hover:text-[#0ea1f0] transition-colors flex items-center gap-2">
              <ChevronRight className="w-4 h-4" />
              العودة للرئيسية
            </Link>
            <Link
              to="/app"
              className="bg-gradient-to-r from-[#0ea1f0] to-[#5282eb] px-6 py-2 rounded-xl hover:shadow-lg hover:shadow-[#0ea1f0]/50 transition-all"
            >
              تسجيل الدخول
            </Link>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black"></div>
          <div className="absolute inset-0 opacity-10">
            <div className="h-full w-full" style={{
              backgroundImage: 'linear-gradient(#0ea1f0 1px, transparent 1px), linear-gradient(90deg, #0ea1f0 1px, transparent 1px)',
              backgroundSize: '50px 50px'
            }}></div>
          </div>
          <div className="absolute top-20 right-20 w-96 h-96 bg-[#0ea1f0] rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-pulse"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-[#0ea1f0] via-white to-[#5282eb] bg-clip-text text-transparent">
              مدونة AL ESTABRAK
            </h1>
            <p className="text-xl text-white/70 mb-4">
              مقالات متخصصة في البرمجة وتطوير التطبيقات
            </p>
            <p className="text-white/60">
              نشارك معك أحدث التقنيات والأساليب في تطوير تطبيقات الخدمات
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid gap-8">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-[#0ea1f0]/20 to-[#5282eb]/20 backdrop-blur-xl rounded-2xl border border-[#0ea1f0]/30 overflow-hidden hover:border-[#0ea1f0]/60 transition-all group"
              >
                <div className="p-8">
                  <div className="flex items-center gap-4 mb-4 text-sm text-white/60">
                    <span className="bg-[#0ea1f0]/20 px-3 py-1 rounded-full text-[#0ea1f0]">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {post.readTime}
                    </div>
                    <div className="flex items-center gap-2">
                      <UserIcon className="w-4 h-4" />
                      {post.author}
                    </div>
                  </div>

                  <h2 className="text-3xl font-bold mb-4 group-hover:text-[#0ea1f0] transition-colors">
                    {post.title}
                  </h2>

                  <p className="text-white/70 leading-relaxed mb-6">
                    {post.excerpt}
                  </p>

                  <Link
                    to={`/blog/${post.id}`}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-[#0ea1f0] to-[#5282eb] px-6 py-3 rounded-xl hover:shadow-lg hover:shadow-[#0ea1f0]/50 transition-all font-bold group"
                  >
                    اقرأ المزيد
                    <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Hoska Dev Promo */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 bg-gradient-to-br from-[#0ea1f0]/30 to-[#5282eb]/30 backdrop-blur-xl rounded-2xl border-2 border-[#0ea1f0]/50 p-12 text-center"
          >
            <h3 className="text-3xl font-bold mb-4">هل تحتاج لتطوير تطبيق مشابه؟</h3>
            <p className="text-white/70 mb-6 text-lg max-w-2xl mx-auto">
              <strong className="text-[#0ea1f0]">Hoska Dev</strong> شركة متخصصة في تطوير التطبيقات والحلول التقنية. 
              نقدم خدمات تطوير شاملة من التصميم وحتى الإطلاق.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://hoskadev.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[#0ea1f0] to-[#5282eb] px-8 py-4 rounded-xl hover:shadow-2xl hover:shadow-[#0ea1f0]/50 transition-all font-bold text-lg"
              >
                زيارة موقع Hoska Dev
              </a>
              <a
                href="https://hoskadev.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 backdrop-blur-sm px-8 py-4 rounded-xl hover:bg-white/20 transition-all border border-white/20 font-bold text-lg"
              >
                تواصل معنا
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-b from-black to-[#0ea1f0]/20 border-t border-[#0ea1f0]/30 py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-6">
            <h3 className="font-bold mb-2">تطوير التطبيق</h3>
            <p className="text-white/60 text-sm mb-4">تم تطوير هذا التطبيق بواسطة</p>
            <a
              href="https://hoskadev.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gradient-to-r from-[#0ea1f0] to-[#5282eb] px-6 py-3 rounded-lg hover:shadow-lg hover:shadow-[#0ea1f0]/50 transition-all font-bold"
            >
              Hoska Dev
            </a>
          </div>
          <div className="border-t border-white/20 pt-6 text-white/60 text-sm">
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
