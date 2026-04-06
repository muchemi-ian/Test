import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export default function WelcomeScreen() {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '-100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="flex-1 bg-white dark:bg-ladybug-dark flex flex-col items-center p-8 transition-colors duration-300"
    >
      <div className="mt-12 mb-12 relative">
        <div className="w-64 h-64 bg-ladybug-dark dark:bg-gray-800 rounded-full overflow-hidden flex items-center justify-center transition-colors">
          <img 
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800" 
            alt="Green Car"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      <h1 className="text-2xl font-bold mb-8 dark:text-white transition-colors">Welcome to <span className="text-ladybug-dark dark:text-ladybug-green">Ladybug</span></h1>

      <div className="w-full space-y-4">
        <div className="flex items-center border border-gray-200 dark:border-gray-800 rounded-full px-4 py-3 bg-gray-50 dark:bg-gray-900 transition-colors">
          <div className="flex items-center gap-1 border-r border-gray-300 dark:border-gray-700 pr-3 mr-3">
            <span className="text-sm font-medium dark:text-white transition-colors">+994</span>
            <ChevronDown size={16} className="text-gray-400" />
          </div>
          <input 
            type="tel" 
            placeholder="987 65 43" 
            className="flex-1 bg-transparent outline-none text-sm dark:text-white transition-colors"
          />
        </div>

        <button 
          onClick={() => navigate('/verify')}
          className="w-full bg-ladybug-dark dark:bg-white dark:text-ladybug-dark text-white py-4 rounded-full font-semibold hover:bg-opacity-90 transition-all active:scale-95"
        >
          Get Started
        </button>
      </div>
    </motion.div>
  );
}
