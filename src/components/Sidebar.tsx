import { motion, AnimatePresence } from 'motion/react';
import { X, User, Clock, CreditCard, Settings, LogOut, Moon, Sun, ChevronRight } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const menuItems = [
    { icon: <User size={20} />, label: 'Profile', path: '#' },
    { icon: <Clock size={20} />, label: 'Ride History', path: '/history' },
    { icon: <CreditCard size={20} />, label: 'Payment', path: '/payment-methods' },
    { icon: <Settings size={20} />, label: 'Settings', path: '#' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm z-[100]"
          />

          {/* Sidebar Content */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute top-0 left-0 bottom-0 w-4/5 max-w-[300px] bg-white dark:bg-ladybug-dark z-[101] shadow-2xl flex flex-col transition-colors duration-300"
          >
            {/* Header */}
            <div className="p-8 pb-10 flex flex-col items-center border-b border-gray-100 dark:border-gray-800 transition-colors">
              <button 
                onClick={onClose}
                className="absolute top-6 right-6 p-2 text-gray-400 hover:text-ladybug-dark dark:hover:text-white transition-colors"
              >
                <X size={24} />
              </button>

              <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border-4 border-ladybug-gray dark:border-gray-800 shadow-sm transition-colors">
                <img 
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200" 
                  alt="User Profile"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="font-bold text-lg dark:text-white transition-colors">Russel Hassano</h3>
              <p className="text-xs text-gray-400 dark:text-gray-500 transition-colors">russel.h@example.com</p>
            </div>

            {/* Menu Items */}
            <div className="flex-1 py-6 px-4 space-y-2">
              {menuItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (item.path !== '#') navigate(item.path);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors group"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-gray-400 group-hover:text-ladybug-green transition-colors">
                      {item.icon}
                    </div>
                    <span className="font-semibold text-sm text-gray-600 dark:text-gray-300 group-hover:text-ladybug-dark dark:group-hover:text-white transition-colors">
                      {item.label}
                    </span>
                  </div>
                  <ChevronRight size={16} className="text-gray-300 dark:text-gray-700" />
                </button>
              ))}
            </div>

            {/* Footer / Theme Toggle */}
            <div className="p-6 border-t border-gray-100 dark:border-gray-800 transition-colors">
              <button
                onClick={toggleTheme}
                className="w-full flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 transition-colors"
              >
                <div className="flex items-center gap-4">
                  {theme === 'light' ? (
                    <Moon size={20} className="text-ladybug-dark" />
                  ) : (
                    <Sun size={20} className="text-ladybug-green" />
                  )}
                  <span className="font-semibold text-sm dark:text-white transition-colors">
                    {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
                  </span>
                </div>
                <div className={cn(
                  "w-10 h-5 rounded-full relative transition-colors",
                  theme === 'dark' ? "bg-ladybug-green" : "bg-gray-300"
                )}>
                  <motion.div
                    animate={{ x: theme === 'dark' ? 20 : 2 }}
                    className="absolute top-1 left-0 w-3 h-3 bg-white rounded-full shadow-sm"
                  />
                </div>
              </button>

              <button className="w-full flex items-center gap-4 p-4 mt-2 text-red-500 font-semibold text-sm hover:bg-red-50 dark:hover:bg-red-500/10 rounded-2xl transition-colors">
                <LogOut size={20} />
                <span>Log Out</span>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
