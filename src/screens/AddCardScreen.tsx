import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, Camera } from 'lucide-react';

export default function AddCardScreen() {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      className="flex-1 bg-white dark:bg-ladybug-dark flex flex-col p-6 transition-colors duration-300"
    >
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 dark:text-white transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-lg font-bold dark:text-white transition-colors">Add Card</h2>
      </div>

      {/* Card Preview */}
      <div className="w-full aspect-[1.6/1] bg-ladybug-dark dark:bg-gray-900 rounded-3xl p-6 text-white flex flex-col justify-between mb-10 shadow-xl relative overflow-hidden transition-colors">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16" />
        
        <div className="flex justify-between items-start">
          <div className="text-ladybug-green text-4xl font-bold">L</div>
          <div className="italic font-black text-xl">VISA</div>
        </div>
        
        <div>
          <div className="text-sm font-light opacity-70 mb-1">Russel Hassano</div>
          <div className="text-xl tracking-widest font-medium">1234 5678 908</div>
        </div>
      </div>

      <div className="space-y-6 flex-1">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider transition-colors">Full Name</label>
          <input 
            type="text" 
            defaultValue="Russel Hassano"
            className="w-full border-b border-gray-200 dark:border-gray-800 py-2 outline-none font-medium bg-transparent dark:text-white transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider transition-colors">Card Number</label>
          <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-800 transition-colors">
            <input 
              type="text" 
              defaultValue="1234 5678 908"
              className="flex-1 py-2 outline-none font-medium bg-transparent dark:text-white transition-colors"
            />
            <Camera size={18} className="text-gray-400 dark:text-gray-600 transition-colors" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider transition-colors">Expiry Date</label>
            <input 
              type="text" 
              defaultValue="12 / 2022"
              className="w-full border-b border-gray-200 dark:border-gray-800 py-2 outline-none font-medium bg-transparent dark:text-white transition-colors"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider transition-colors">CVV</label>
            <input 
              type="text" 
              defaultValue="010"
              className="w-full border-b border-gray-200 dark:border-gray-800 py-2 outline-none font-medium bg-transparent dark:text-white transition-colors"
            />
          </div>
        </div>
      </div>

      <button 
        onClick={() => navigate(-1)}
        className="w-full bg-ladybug-dark dark:bg-white dark:text-ladybug-dark text-white py-4 rounded-full font-semibold hover:bg-opacity-90 transition-all active:scale-95 mt-8"
      >
        Add Card
      </button>
    </motion.div>
  );
}
