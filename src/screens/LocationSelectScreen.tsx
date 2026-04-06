import { useState, ReactNode, MouseEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Home, Clock, MapPin, Star, Plus, X } from 'lucide-react';
import { cn } from '../lib/utils';

interface LocationItem {
  id: number;
  name: string;
  address: string;
  icon: ReactNode;
  isFavorite?: boolean;
}

export default function LocationSelectScreen() {
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  
  const [recentLocations, setRecentLocations] = useState<LocationItem[]>([
    { id: 1, name: 'Home', address: 'Spring St. 140', icon: <Home size={18} />, isFavorite: true },
    { id: 2, name: 'Upton St. 99', address: '99 Upton Street, NY', icon: <Clock size={18} />, isFavorite: false },
    { id: 3, name: 'Sparkvill Ave 111', address: '111 Sparkvill Avenue', icon: <Clock size={18} />, isFavorite: true },
    { id: 4, name: 'James Cameron Plasa', address: 'Plaza Center, 5th Ave', icon: <Clock size={18} />, isFavorite: false },
  ]);

  const favorites = recentLocations.filter(loc => loc.isFavorite);

  const toggleFavorite = (id: number, e: MouseEvent) => {
    e.stopPropagation();
    setHasChanges(true);
    setRecentLocations(prev => prev.map(loc => 
      loc.id === id ? { ...loc, isFavorite: !loc.isFavorite } : loc
    ));
  };

  const handleBack = () => {
    if (hasChanges) {
      setShowConfirm(true);
    } else {
      navigate(-1);
    }
  };

  return (
    <motion.div 
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      className="flex-1 bg-white dark:bg-ladybug-dark flex flex-col relative transition-colors duration-300"
    >
      <div className="p-6 border-b border-gray-100 dark:border-gray-800 transition-colors">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={handleBack} className="p-2 -ml-2 dark:text-white transition-colors">
            <ChevronLeft size={24} />
          </button>
          <h2 className="text-lg font-bold dark:text-white transition-colors">Select Location</h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-ladybug-dark dark:bg-white transition-colors" />
            <input 
              type="text" 
              defaultValue="Wilson Terrace 219 W"
              onChange={() => setHasChanges(true)}
              className="flex-1 text-sm font-medium outline-none border-b border-gray-100 dark:border-gray-800 pb-2 bg-transparent dark:text-white transition-colors"
            />
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-ladybug-green transition-colors" />
            <input 
              type="text" 
              placeholder="Where to?"
              defaultValue="Diana Trail 115 A"
              onChange={() => setHasChanges(true)}
              className="flex-1 text-sm font-medium outline-none border-b border-gray-100 dark:border-gray-800 pb-2 bg-transparent dark:text-white transition-colors"
            />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        {/* Favorites Section */}
        <div className="p-6 pb-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 transition-colors">Favorites</h3>
            <button className="text-ladybug-green p-1">
              <Plus size={18} />
            </button>
          </div>
          
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 -mx-2 px-2">
            <AnimatePresence mode="popLayout">
              {favorites.map((fav) => (
                <motion.button
                  layout
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  key={fav.id}
                  onClick={() => navigate('/ride-summary')}
                  className="flex flex-col items-center gap-2 min-w-[80px]"
                >
                  <div className="w-14 h-14 rounded-2xl bg-ladybug-gray dark:bg-gray-900 flex items-center justify-center text-ladybug-dark dark:text-white relative group transition-colors">
                    {fav.icon}
                    <div 
                      onClick={(e) => toggleFavorite(fav.id, e)}
                      className="absolute -top-1 -right-1 w-5 h-5 bg-white dark:bg-ladybug-dark rounded-full shadow-sm flex items-center justify-center text-ladybug-green border border-gray-100 dark:border-gray-800 transition-colors"
                    >
                      <Star size={10} fill="currentColor" />
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-ladybug-dark dark:text-gray-400 truncate w-full text-center transition-colors">{fav.name}</span>
                </motion.button>
              ))}
            </AnimatePresence>
            
            {favorites.length === 0 && (
              <div className="text-xs text-gray-400 dark:text-gray-600 py-4 italic transition-colors">No favorites yet</div>
            )}
          </div>
        </div>

        {/* Recent Locations Section */}
        <div className="p-6 pt-2 space-y-6">
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-4 transition-colors">Recent</h3>
          {recentLocations.map((loc) => (
            <div 
              key={loc.id}
              className="flex items-center gap-4 w-full text-left group"
            >
              <button 
                onClick={() => navigate('/ride-summary')}
                className="flex-1 flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-full bg-gray-50 dark:bg-gray-900 flex items-center justify-center text-gray-400 dark:text-gray-500 group-hover:bg-ladybug-green group-hover:text-white transition-colors">
                  {loc.icon}
                </div>
                <div className="flex-1 border-b border-gray-50 dark:border-gray-800 pb-4 transition-colors">
                  <div className="font-semibold text-sm dark:text-white transition-colors">{loc.name}</div>
                  {loc.address && <div className="text-xs text-gray-400 dark:text-gray-500 mt-0.5 transition-colors">{loc.address}</div>}
                </div>
              </button>
              
              <button 
                onClick={(e) => toggleFavorite(loc.id, e)}
                className={cn(
                  "p-2 rounded-full transition-colors",
                  loc.isFavorite ? "text-ladybug-green" : "text-gray-200 dark:text-gray-700 hover:text-gray-400"
                )}
              >
                <Star size={18} fill={loc.isFavorite ? "currentColor" : "none"} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6">
        <button 
          onClick={() => navigate('/ride-summary')}
          className="w-full bg-ladybug-dark dark:bg-white dark:text-ladybug-dark text-white py-4 rounded-full font-semibold hover:bg-opacity-90 transition-all active:scale-95"
        >
          Done
        </button>
      </div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {showConfirm && (
          <div className="absolute inset-0 z-50 flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-ladybug-dark rounded-[32px] p-8 w-full max-w-xs shadow-2xl text-center border dark:border-gray-800"
            >
              <div className="w-16 h-16 bg-red-50 dark:bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <X size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2 dark:text-white">Unsaved Changes</h3>
              <p className="text-gray-400 dark:text-gray-500 text-sm mb-8 transition-colors">
                You have unsaved changes. Are you sure you want to leave?
              </p>
              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => navigate(-1)}
                  className="w-full bg-red-500 text-white py-4 rounded-full font-semibold hover:bg-red-600 transition-all active:scale-95"
                >
                  Yes, Leave
                </button>
                <button 
                  onClick={() => setShowConfirm(false)}
                  className="w-full bg-gray-100 dark:bg-gray-900 dark:text-white text-ladybug-dark py-4 rounded-full font-semibold hover:bg-gray-200 dark:hover:bg-gray-800 transition-all active:scale-95"
                >
                  Stay Here
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
