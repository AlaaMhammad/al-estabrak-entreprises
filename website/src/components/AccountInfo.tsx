import { User } from '../AppMain';
import { useState } from 'react';
import { ChevronRight, Camera, User as UserIcon, Mail, Phone, Save, Shield, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface AccountInfoProps {
  user: User;
  onBack: () => void;
  onUpdateUser: (user: User) => void;
}

export function AccountInfo({ user, onBack, onUpdateUser }: AccountInfoProps) {
  const [showImagePicker, setShowImagePicker] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    photoURL: user.photoURL,
    phone: '',
    birthDate: ''
  });

  const avatarOptions = [
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop'
  ];

  const handleImageSelect = (imageUrl: string) => {
    setFormData({ ...formData, photoURL: imageUrl });
    setShowImagePicker(false);
  };

  const handleSave = () => {
    const updatedUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: formData.photoURL
    };
    onUpdateUser(updatedUser);
    onBack();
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
            <span className="text-[#0ea1f0] text-xs font-mono">ACCOUNT INFO</span>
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
                <UserIcon className="w-7 h-7 text-white" />
              </motion.div>
              <div>
                <h1 className="text-xl text-white font-bold">معلومات الحساب</h1>
                <p className="text-[#0ea1f0] text-sm font-mono">PROFILE SETTINGS</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-md mx-auto"
        >
          <div className="bg-gradient-to-br from-[#0ea1f0]/10 to-[#5282eb]/10 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-white/10">
            {/* Profile Picture Section */}
            <div className="flex flex-col items-center mb-6">
              <div className="relative mb-3">
                <motion.div
                  animate={{ 
                    boxShadow: ['0 0 20px rgba(14, 161, 240, 0.5)', '0 0 40px rgba(14, 161, 240, 0.8)', '0 0 20px rgba(14, 161, 240, 0.5)']
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-24 h-24 rounded-full border-4 border-[#0ea1f0] overflow-hidden"
                >
                  <img 
                    src={formData.photoURL} 
                    alt={formData.name}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <button
                  onClick={() => setShowImagePicker(!showImagePicker)}
                  className="absolute bottom-0 right-0 w-8 h-8 bg-gradient-to-br from-[#0ea1f0] to-[#5282eb] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform border-2 border-black"
                >
                  <Camera className="w-4 h-4 text-white" />
                </button>
              </div>
              <p className="text-sm text-white/60 font-mono">CHANGE AVATAR</p>
            </div>

            {/* Image Picker */}
            {showImagePicker && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-6 p-4 bg-black/40 backdrop-blur-sm rounded-xl border border-[#0ea1f0]/30"
              >
                <h3 className="text-sm text-[#0ea1f0] mb-3 font-mono">SELECT AVATAR:</h3>
                <div className="grid grid-cols-4 gap-3">
                  {avatarOptions.map((url, index) => (
                    <motion.button
                      key={index}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleImageSelect(url)}
                      className={`relative rounded-full overflow-hidden transition-all ${
                        formData.photoURL === url ? 'ring-4 ring-[#0ea1f0]' : 'ring-2 ring-white/20 hover:ring-[#0ea1f0]/50'
                      }`}
                    >
                      <img src={url} alt={`Avatar ${index + 1}`} className="w-full h-full object-cover" />
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Name Input */}
            <div className="mb-5">
              <label className="block text-sm text-white/90 mb-2 font-mono">FULL NAME</label>
              <div className="relative">
                <UserIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pr-11 pl-4 py-3 border-2 border-white/20 rounded-xl focus:outline-none focus:border-[#0ea1f0] transition-colors bg-black/40 backdrop-blur-sm text-white placeholder-white/40"
                  placeholder="الاسم الكامل"
                />
              </div>
            </div>

            {/* Email Input */}
            <div className="mb-5">
              <label className="block text-sm text-white/90 mb-2 font-mono">EMAIL</label>
              <div className="relative">
                <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pr-11 pl-4 py-3 border-2 border-white/20 rounded-xl focus:outline-none focus:border-[#0ea1f0] transition-colors bg-black/40 backdrop-blur-sm text-white placeholder-white/40"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            {/* Phone Input (Optional) */}
            <div className="mb-5">
              <label className="block text-sm text-white/90 mb-2 font-mono">PHONE (OPTIONAL)</label>
              <div className="relative">
                <Phone className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full pr-11 pl-4 py-3 border-2 border-white/20 rounded-xl focus:outline-none focus:border-[#0ea1f0] transition-colors bg-black/40 backdrop-blur-sm text-white placeholder-white/40"
                  placeholder="+966 5X XXX XXXX"
                />
              </div>
            </div>

            {/* Save Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSave}
              className="w-full bg-gradient-to-r from-[#0ea1f0] to-[#5282eb] text-white py-3 rounded-xl font-medium shadow-2xl shadow-[#0ea1f0]/50 hover:shadow-[#0ea1f0]/70 transition-all flex items-center justify-center gap-2 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              <Save className="w-5 h-5 relative z-10" />
              <span className="relative z-10 font-mono">SAVE CHANGES</span>
            </motion.button>
          </div>

          {/* Security Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 bg-black/40 backdrop-blur-xl border border-[#0ea1f0]/20 rounded-2xl p-5"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-[#0ea1f0]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-[#0ea1f0]" />
              </div>
              <div>
                <h3 className="text-white font-medium mb-1 flex items-center gap-2">
                  أمان البيانات
                  <Zap className="w-4 h-4 text-[#0ea1f0]" />
                </h3>
                <p className="text-sm text-white/70 leading-relaxed">
                  جميع بياناتك محفوظة بكل آمان ومشفر. نحن نحترم خصوصيتك ولا نشارك معلوماتك مع أي طرف ثالث.
                </p>
                <p className="text-xs text-[#0ea1f0] mt-2 font-mono">SECURE • ENCRYPTED • PRIVATE</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}