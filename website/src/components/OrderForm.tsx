import { useState, useEffect } from 'react';
import { ServiceType, Order } from '../App';
import { Search, Wrench, Zap, Shield, FileCheck, Minus, Plus, Calendar, Clock, MapPin, Check, ChevronRight, Car } from 'lucide-react';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    pickupLocation: '',
    details: '',
    numberOfPeople: 1,
    duration: '',
    carModel: '',
    carYear: '',
    notes: '',
    price: 0
  });

  const serviceName = 
    serviceType === 'comprehensive-inspection' ? 'فحص شامل قبل الشراء' : 
    serviceType === 'mechanical-inspection' ? 'فحص ميكانيكي متقدم' : 
    serviceType === 'electrical-inspection' ? 'فحص كهربائي وإلكتروني' :
    serviceType === 'body-inspection' ? 'فحص الهيكل والبودي' :
    'تقرير الحالة والتقييم';

  const getServiceIcon = () => {
    switch (serviceType) {
      case 'comprehensive-inspection':
        return <Search className="w-8 h-8 text-white" />;
      case 'mechanical-inspection':
        return <Wrench className="w-8 h-8 text-white" />;
      case 'electrical-inspection':
        return <Zap className="w-8 h-8 text-white" />;
      case 'body-inspection':
        return <Shield className="w-8 h-8 text-white" />;
      case 'evaluation-report':
        return <FileCheck className="w-8 h-8 text-white" />;
    }
  };

  const durations = 
    serviceType === 'comprehensive-inspection' ? ['1.5 ساعة', '2 ساعة', '3 ساعات'] :
    serviceType === 'mechanical-inspection' ? ['1 ساعة', '1.5 ساعة', '2 ساعة'] :
    serviceType === 'electrical-inspection' ? ['45 دقيقة', '1 ساعة', '1.5 ساعة'] :
    serviceType === 'body-inspection' ? ['45 دقيقة', '1 ساعة', '1.5 ساعة'] :
    ['2 ساعة', '3 ساعات', '4 ساعات'];

  const basePrice = 
    serviceType === 'comprehensive-inspection' ? 800 :
    serviceType === 'mechanical-inspection' ? 600 :
    serviceType === 'electrical-inspection' ? 500 :
    serviceType === 'body-inspection' ? 400 :
    1000;

  useEffect(() => {
    let price = basePrice;
    
    const durationMultiplier = 
      formData.duration === durations[1] ? 1.2 : 
      formData.duration === durations[2] ? 1.4 : 
      1;
    
    price = price * durationMultiplier;
    
    const finalPrice = price * 1.15;
    
    setFormData(prev => ({ ...prev, price: Math.round(finalPrice) }));
  }, [formData.duration]);

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.duration !== '' && formData.carModel !== '';
      case 2:
        return formData.date !== '' && formData.time !== '';
      case 3:
        return formData.address !== '' && formData.pickupLocation !== '';
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (isStepValid(currentStep)) {
      if (currentStep < 4) {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const handleSubmit = () => {
    if (isStepValid(1) && isStepValid(2) && isStepValid(3)) {
      onSubmit({
        serviceType,
        date: formData.date,
        time: formData.time,
        address: formData.address,
        price: formData.price,
        details: formData.details || `${serviceName} - ${formData.carModel} ${formData.carYear}`,
        numberOfPeople: 1,
        tourDuration: formData.duration,
        pickupLocation: formData.pickupLocation,
        specialRequests: formData.notes
      });
    }
  };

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

      {/* Header */}
      <div className="relative z-10 bg-gradient-to-br from-[#0ea1f0]/20 via-[#5282eb]/20 to-[#38657d]/20 backdrop-blur-2xl border-b-2 border-[#0ea1f0]/30 text-white p-6 shadow-2xl">
        <div className="max-w-md mx-auto">
          <button
            onClick={onCancel}
            className="mb-4 text-[#0ea1f0] hover:text-white flex items-center gap-2 transition-colors bg-black/40 backdrop-blur-sm px-4 py-2 rounded-xl border border-[#0ea1f0]/30"
          >
            <ChevronRight className="w-5 h-5" />
            <span className="font-mono text-sm">BACK</span>
          </button>

          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 bg-gradient-to-br from-[#0ea1f0] to-[#5282eb] rounded-xl flex items-center justify-center shadow-lg border-2 border-[#0ea1f0]/50">
              {getServiceIcon()}
            </div>
            <div>
              <h1 className="text-xl font-bold">{serviceName}</h1>
              <p className="text-[#0ea1f0] text-xs font-mono">INSPECTION FORM</p>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex-1">
                <div className={`h-1.5 rounded-full transition-all duration-300 ${
                  step <= currentStep ? 'bg-[#0ea1f0] shadow-lg shadow-[#0ea1f0]/50' : 'bg-white/20'
                }`}></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-[10px] text-[#0ea1f0] font-mono">
            <span>DETAILS</span>
            <span>DATE</span>
            <span>LOCATION</span>
            <span>CONFIRM</span>
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="relative z-10 max-w-md mx-auto px-4 mt-6">
        <div className="bg-gradient-to-br from-[#0ea1f0]/10 to-[#5282eb]/10 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-white/10">
          {/* Step 1: Details */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl text-white mb-4 flex items-center gap-2">
                  <Car className="w-6 h-6 text-[#0ea1f0]" />
                  تفاصيل السيارة
                </h2>

                {/* Car Model */}
                <div className="mb-5">
                  <label className="block text-sm text-white/90 mb-2">موديل السيارة</label>
                  <input
                    type="text"
                    value={formData.carModel}
                    onChange={(e) => setFormData({ ...formData, carModel: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-white/20 rounded-xl focus:outline-none focus:border-[#0ea1f0] transition-colors bg-white/5 backdrop-blur-sm text-white placeholder-white/40"
                    placeholder="مثال: تويوتا كامري، هوندا أكورد"
                  />
                </div>

                {/* Car Year */}
                <div className="mb-5">
                  <label className="block text-sm text-white/90 mb-2">سنة الصنع</label>
                  <input
                    type="text"
                    value={formData.carYear}
                    onChange={(e) => setFormData({ ...formData, carYear: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-white/20 rounded-xl focus:outline-none focus:border-[#0ea1f0] transition-colors bg-white/5 backdrop-blur-sm text-white placeholder-white/40"
                    placeholder="مثال: 2022"
                  />
                </div>

                {/* Duration Selection */}
                <div className="mb-5">
                  <label className="block text-sm text-white/90 mb-3">مدة الفحص المتوقعة</label>
                  <div className="grid grid-cols-3 gap-3">
                    {durations.map((duration) => (
                      <button
                        key={duration}
                        type="button"
                        onClick={() => setFormData({ ...formData, duration })}
                        className={`p-3 rounded-xl border-2 transition-all text-sm ${
                          formData.duration === duration
                            ? 'border-[#0ea1f0] bg-[#0ea1f0] text-white shadow-lg shadow-[#0ea1f0]/50'
                            : 'border-white/20 text-white/80 hover:border-[#0ea1f0] bg-white/5'
                        }`}
                      >
                        {duration}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Details */}
                <div>
                  <label className="block text-sm text-white/90 mb-2">ملاحظات عن السيارة (اختياري)</label>
                  <textarea
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    className="w-full p-3 border-2 border-white/20 rounded-xl focus:outline-none focus:border-[#0ea1f0] transition-colors resize-none bg-white/5 backdrop-blur-sm text-white placeholder-white/40"
                    rows={3}
                    placeholder="مثال: حالة ظاهرية جيدة، لا توجد حوادث سابقة"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Date & Time */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl text-white mb-4 flex items-center gap-2">
                <Calendar className="w-6 h-6 text-[#0ea1f0]" />
                اختيار الموعد
              </h2>

              {/* Date Input */}
              <div>
                <label className="block text-sm text-white/90 mb-2">التاريخ</label>
                <div className="relative">
                  <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full pr-11 pl-4 py-3 border-2 border-white/20 rounded-xl focus:outline-none focus:border-[#0ea1f0] transition-colors bg-white/5 backdrop-blur-sm text-white"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>

              {/* Time Input */}
              <div>
                <label className="block text-sm text-white/90 mb-2">الوقت</label>
                <div className="relative">
                  <Clock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full pr-11 pl-4 py-3 border-2 border-white/20 rounded-xl focus:outline-none focus:border-[#0ea1f0] transition-colors bg-white/5 backdrop-blur-sm text-white"
                  />
                </div>
              </div>

              <div className="bg-[#0ea1f0]/20 backdrop-blur-sm rounded-xl p-4 border border-[#0ea1f0]/30">
                <p className="text-sm text-white text-center">
                  💡 يُنصح بالحجز قبل 24 ساعة على الأقل
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Location */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl text-white mb-4 flex items-center gap-2">
                <MapPin className="w-6 h-6 text-[#0ea1f0]" />
                موقع الفحص
              </h2>

              {/* Address Input */}
              <div>
                <label className="block text-sm text-white/90 mb-2">العنوان الكامل</label>
                <div className="relative">
                  <MapPin className="absolute right-3 top-3 text-white/50 w-5 h-5" />
                  <textarea
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full pr-11 pl-4 py-3 border-2 border-white/20 rounded-xl focus:outline-none focus:border-[#0ea1f0] transition-colors resize-none bg-white/5 backdrop-blur-sm text-white placeholder-white/40"
                    rows={3}
                    placeholder="المدينة، الحي، الشارع، رقم المبنى..."
                  />
                </div>
              </div>

              {/* Pickup Location */}
              <div>
                <label className="block text-sm text-white/90 mb-2">اسم الموقع/المعلم</label>
                <input
                  type="text"
                  value={formData.pickupLocation}
                  onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-white/20 rounded-xl focus:outline-none focus:border-[#0ea1f0] transition-colors bg-white/5 backdrop-blur-sm text-white placeholder-white/40"
                  placeholder="مثال: حي النرجس، طريق الملك فهد..."
                />
              </div>

              {/* Special Notes */}
              <div>
                <label className="block text-sm text-white/90 mb-2">ملاحظات خاصة (اختياري)</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-white/20 rounded-xl focus:outline-none focus:border-[#0ea1f0] transition-colors resize-none bg-white/5 backdrop-blur-sm text-white placeholder-white/40"
                  rows={3}
                  placeholder="أي معلومات إضافية..."
                />
              </div>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-[#0ea1f0] to-[#5282eb] rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[#0ea1f0]/50">
                  <Check className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl text-white mb-2">تأكيد الحجز</h2>
                <p className="text-white/60 text-sm">يرجى مراجعة التفاصيل قبل التأكيد</p>
              </div>

              <div className="space-y-3 bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-white/70">الخدمة:</span>
                  <span className="text-white font-medium">{serviceName}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-white/70">السيارة:</span>
                  <span className="text-white">{formData.carModel} {formData.carYear}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-white/70">التاريخ:</span>
                  <span className="text-white">{formData.date}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-white/70">الوقت:</span>
                  <span className="text-white">{formData.time}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-white/70">المدة:</span>
                  <span className="text-white">{formData.duration}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-white/70">الموقع:</span>
                  <span className="text-white text-sm text-left">{formData.pickupLocation}</span>
                </div>
                <div className="flex items-center justify-between py-3 bg-gradient-to-r from-[#0ea1f0] to-[#5282eb] -mx-4 px-4 rounded-b-xl">
                  <span className="text-white font-medium">الإجمالي (شامل الضريبة):</span>
                  <span className="text-2xl text-white font-bold">{formData.price} ر.س</span>
                </div>
              </div>

              <div className="bg-[#0ea1f0]/20 backdrop-blur-sm border border-[#0ea1f0]/30 rounded-xl p-4">
                <p className="text-sm text-white text-center">
                  💰 الدفع نقداً بعد الانتهاء من الفحص
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 mt-6">
            {currentStep > 1 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                className="flex-1 bg-white/10 text-white py-3 rounded-xl hover:bg-white/20 transition-colors backdrop-blur-sm"
              >
                السابق
              </button>
            )}
            {currentStep < 4 ? (
              <button
                onClick={handleNext}
                disabled={!isStepValid(currentStep)}
                className={`flex-1 py-3 rounded-xl transition-all ${
                  isStepValid(currentStep)
                    ? 'bg-gradient-to-r from-[#0ea1f0] to-[#5282eb] text-white hover:shadow-lg hover:shadow-[#0ea1f0]/50'
                    : 'bg-white/10 text-white/40 cursor-not-allowed'
                }`}
              >
                التالي
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex-1 bg-gradient-to-r from-[#0ea1f0] to-[#5282eb] text-white py-3 rounded-xl hover:shadow-lg hover:shadow-[#0ea1f0]/50 transition-all"
              >
                تأكيد الحجز
              </button>
            )}
          </div>
        </div>

        {/* Price Preview */}
        {currentStep < 4 && (
          <div className="mt-4 bg-gradient-to-r from-[#0ea1f0] to-[#5282eb] rounded-xl p-4 flex items-center justify-between shadow-lg shadow-[#0ea1f0]/30">
            <span className="text-white">التكلفة المتوقعة:</span>
            <span className="text-2xl text-white font-bold">{formData.price} ر.س</span>
          </div>
        )}
      </div>
    </div>
  );
}