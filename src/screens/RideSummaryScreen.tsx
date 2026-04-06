import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, Star } from 'lucide-react';

export default function RideSummaryScreen() {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      className="flex-1 bg-white dark:bg-ladybug-dark flex flex-col transition-colors duration-300"
    >
      <div className="p-6 flex items-center gap-4">
        <button onClick={() => navigate('/map')} className="p-2 -ml-2 dark:text-white transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-lg font-bold dark:text-white transition-colors">Your Ride</h2>
      </div>

      <div className="flex-1 flex flex-col items-center px-8 pt-4">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2 transition-colors">Your ride is</p>
          <h1 className="text-5xl font-bold text-ladybug-dark dark:text-white transition-colors">$5.58</h1>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-4 transition-colors">March 21, 2020 at 10:30 a.m.</p>
        </div>

        <div className="w-full bg-gray-50 dark:bg-gray-900 rounded-[40px] p-8 flex flex-col items-center transition-colors">
          <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border-4 border-white dark:border-ladybug-dark shadow-sm transition-colors">
            <img 
              src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200" 
              alt="Driver"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <h3 className="font-bold text-lg mb-4 dark:text-white transition-colors">Michael Douglas</h3>
          
          <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4 transition-colors">Rate your driver</p>
          
          <div className="flex gap-2 mb-8">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star 
                key={s} 
                size={24} 
                className={s <= 4 ? "fill-ladybug-green text-ladybug-green" : "text-gray-200 dark:text-gray-800"} 
              />
            ))}
          </div>

          <div className="w-full">
            <textarea 
              placeholder="Your message..."
              className="w-full h-24 bg-white dark:bg-ladybug-dark rounded-2xl p-4 text-sm outline-none resize-none border border-gray-100 dark:border-gray-800 dark:text-white transition-colors"
            />
          </div>
        </div>
      </div>

      <div className="p-6">
        <button 
          onClick={() => navigate('/map')}
          className="w-full bg-ladybug-dark dark:bg-white dark:text-ladybug-dark text-white py-4 rounded-full font-semibold hover:bg-opacity-90 transition-all active:scale-95"
        >
          Done
        </button>
      </div>
    </motion.div>
  );
}
