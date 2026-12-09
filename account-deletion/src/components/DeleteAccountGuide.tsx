import { User, FileText, CheckCircle, AlertTriangle, ArrowDown } from "lucide-react";
import step1Image from "figma:asset/3b2f81285372f5e97039d1b9f0d3f4194c021292.png";
import step2Image from "figma:asset/92171feff7490248ed5535fad376c89fdef8fa74.png";
import step3Image from "figma:asset/70a9f2dbceb9d86f341642f4b6bb59468cb78c0b.png";
import logoImage from "figma:asset/10836f8ccc0f09c035262f6ba1f942f06c388057.png";

export function DeleteAccountGuide() {
  const steps = [
    {
      number: 1,
      icon: User,
      title: "اضغط على أيقونة الحساب",
      description: "في أسفل التطبيق، اضغط على أيقونة \"الحساب\" (الأيقونة الزرقاء الفاتحة على شكل مستخدم في أقصى اليسار من شريط التنقل السفلي الأزرق) للوصول إلى صفحة ملفك الشخصي.",
      image: step1Image
    },
    {
      number: 2,
      icon: FileText,
      title: "ابحث عن زر حذف الحساب",
      description: 'قم بالتمرير للأسفل في صفحة الحساب، ثم اضغط على زر "حذف الحساب" الأحمر الموجود في أسفل الصفحة.',
      image: step2Image
    },
    {
      number: 3,
      icon: CheckCircle,
      title: "تأكيد حذف الحساب",
      description: 'ستظهر نافذة تحذير. اقرأ التحذير بعناية، ثم اضغط على زر "حذف" الأحمر لإتمام العملية، أو "إلغاء" للعودة.',
      image: step3Image
    }
  ];

  return (
    <div className="min-h-screen" dir="rtl" style={{ background: 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 50%, #90caf9 100%)' }}>
      {/* Header */}
      <div className="text-white py-16 px-4" style={{ background: 'linear-gradient(135deg, #0d47a1 0%, #1565c0 30%, #1976d2 50%, #1e88e5 70%, #2196f3 100%)' }}>
        <div className="max-w-6xl mx-auto text-center">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl w-64 h-64 mx-auto mb-6 flex items-center justify-center shadow-2xl">
            <img
              src={logoImage} 
              alt="AL ESTABRAK ENTREPRISES Logo" 
              className="w-56 h-56 object-contain"
            />
          </div>
          <h1 className="text-4xl mb-2">حذف الحساب على التطبيق</h1>
          <h2 className="text-3xl mb-1">AL ESTABRAK ENTREPRISES</h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Warning Banner */}
        <div className="p-6 rounded-3xl mb-12 flex gap-4" style={{ background: 'linear-gradient(to right, #ffebee, #fce4ec)', borderRight: '4px solid #d32f2f' }}>
          <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#c62828' }} />
          <div>
            <h3 className="text-lg mb-2" style={{ color: '#b71c1c' }}>تحذير هام - إجراء نهائي</h3>
            <p style={{ color: '#c62828' }}>
              حذف حسابك إجراء نهائي ولا يمكن التراجع عنه (IRREVERSIBLE ACTION). سيتم حذف جميع بياناتك، حجوزاتك، طلبات الخدمة، الصور، التقييمات، وجميع معلوماتك الشخصية بشكل نهائي من AL ESTABRAK ENTREPRISES ولن تتمكن من استرجاعها أبداً.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={step.number}>
              <div className="bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-shadow" style={{ border: '2px solid transparent', backgroundImage: 'linear-gradient(white, white), linear-gradient(135deg, #1565c0, #1976d2, #1e88e5)', backgroundOrigin: 'border-box', backgroundClip: 'padding-box, border-box' }}>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Content Side */}
                  <div className="order-2 md:order-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 text-white rounded-full flex items-center justify-center text-2xl flex-shrink-0 shadow-lg" style={{ background: 'linear-gradient(135deg, #1565c0, #1e88e5)' }}>
                        {step.number}
                      </div>
                      <step.icon className="w-10 h-10" style={{ color: '#1976d2' }} />
                    </div>
                    <h3 className="text-3xl text-gray-800 mb-4">{step.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Image Side */}
                  <div className="order-1 md:order-2">
                    <div className="relative">
                      <div className="rounded-3xl p-4 shadow-inner" style={{ background: 'linear-gradient(135deg, #e3f2fd, #bbdefb)' }}>
                        <img
                          src={step.image} 
                          alt={`الخطوة ${step.number}`}
                          className="w-full h-auto rounded-2xl shadow-lg"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="flex justify-center my-8">
                  <ArrowDown className="w-10 h-10 animate-bounce" style={{ color: '#1e88e5' }} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}