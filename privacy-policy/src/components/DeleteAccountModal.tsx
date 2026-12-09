import { AlertTriangle, Trash2, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DeleteAccountModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteAccountModal({ isOpen, onConfirm, onCancel }: DeleteAccountModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[10000] flex items-center justify-center p-4" dir="rtl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          className="relative bg-gradient-to-br from-red-500/20 via-[#0ea1f0]/20 to-red-500/20 backdrop-blur-2xl rounded-2xl max-w-sm w-full p-6 border-2 border-red-500/50 overflow-hidden shadow-2xl"
        >
          {/* Animated Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 via-red-500/30 to-red-500/0 animate-pulse"></div>
          
          {/* Corner Decorations */}
          <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-red-500/50 rounded-tr-lg"></div>
          <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-red-500/50 rounded-bl-lg"></div>

          <div className="relative z-10">
            {/* Icon */}
            <div className="flex justify-center mb-4">
              <motion.div
                animate={{ 
                  boxShadow: ['0 0 20px rgba(239, 68, 68, 0.5)', '0 0 40px rgba(239, 68, 68, 0.8)', '0 0 20px rgba(239, 68, 68, 0.5)']
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-4"
              >
                <AlertTriangle className="w-12 h-12 text-white" />
              </motion.div>
            </div>

            {/* Title */}
            <div className="flex items-center justify-center gap-2 mb-3">
              <h2 className="text-white text-xl font-bold">تحذير: حذف الحساب</h2>
              <Zap className="w-5 h-5 text-red-400" />
            </div>
            <p className="text-center text-red-400 text-xs font-mono mb-4">WARNING • PERMANENT ACTION</p>

            {/* Message */}
            <p className="text-white/80 text-center mb-6 leading-relaxed text-sm">
              هل أنت متأكد من حذف حسابك؟ سيتم حذف جميع بياناتك وحجوزاتك بشكل نهائي ولا يمكن التراجع عن هذا الإجراء.
            </p>

            {/* Warning Box */}
            <div className="bg-red-500/20 backdrop-blur-sm border border-red-500/40 rounded-xl p-4 mb-6">
              <div className="flex items-center justify-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                <p className="text-sm text-red-400 font-medium">
                  هذا الإجراء لا يمكن التراجع عنه
                </p>
              </div>
              <p className="text-xs text-red-400/70 text-center mt-2 font-mono">IRREVERSIBLE ACTION</p>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onCancel}
                className="flex-1 bg-black/60 backdrop-blur-sm hover:bg-black/80 text-white rounded-xl py-3 transition-all border border-white/20 font-mono"
              >
                CANCEL
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onConfirm}
                className="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-xl py-3 transition-all flex items-center justify-center gap-2 shadow-2xl shadow-red-500/50 font-mono relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                <Trash2 className="w-4 h-4 relative z-10" />
                <span className="relative z-10">DELETE</span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
