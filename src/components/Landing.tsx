import { ShieldCheck, Shirt, Zap } from 'lucide-react';
import { auth, googleProvider } from '../lib/firebase';
import { signInWithPopup } from 'firebase/auth';
import { motion } from 'motion/react';

export default function Landing() {
  const login = () => signInWithPopup(auth, googleProvider);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#f27d26] rounded-full blur-[120px] mix-blend-screen animate-pulse" />
        </div>

        <div className="z-10 text-center max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-2 mb-8"
          >
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
              <Shirt className="text-black w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight">WARDROBE</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-[12vw] sm:text-[10vw] font-black leading-[0.8] uppercase tracking-tighter mb-8"
          >
            Dress <br /> Smarter.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 font-medium"
          >
            A rule-based digital wardrobe manager that understands your style, 
            local weather, and upcoming occasions.
          </motion.p>

          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6, delay: 0.8 }}
          >
            <button
              onClick={login}
              className="bg-white text-black px-10 py-5 rounded-full text-lg font-bold hover:scale-105 transition-transform active:scale-95"
            >
              Get Started Free
            </button>
          </motion.div>
        </div>

        <div className="absolute bottom-10 flex gap-12 text-sm font-bold tracking-widest text-gray-500 uppercase">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4" /> Rule-Based
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" /> Private
          </div>
        </div>
      </section>

      {/* Feature Section (Minimal Utility) */}
      <section className="bg-white text-black py-24 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-template-columns: repeat(3, 1fr) gap-12">
          <div className="space-y-4">
            <h3 className="text-4xl font-black uppercase tracking-tight">Digital Inventory</h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              Manage your entire collection from your pocket. Categorize by type, color, and fabric.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-4xl font-black uppercase tracking-tight">Weather Aware</h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              Auto-syncs with local forecast to suggest breathable linens for heat or layered knits for cold.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-4xl font-black uppercase tracking-tight">No Black Boxes</h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              Transparent rules. You decide what works for Formal vs Casual. Total control over your logic.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
