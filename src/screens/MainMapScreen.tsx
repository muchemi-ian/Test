import { useState, ReactNode, useRef, MouseEvent } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, Search, CreditCard, ChevronLeft, Car, User, Users, MapPin, Navigation, Clock, Smartphone, Moon, Sun } from 'lucide-react';
import { cn } from '../lib/utils';
import { useTheme } from '../contexts/ThemeContext';
import Sidebar from '../components/Sidebar';

interface Point {
  x: number;
  y: number;
}

export default function MainMapScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [selectedType, setSelectedType] = useState<'economy' | 'luxury' | 'family'>('economy');
  const [pickup, setPickup] = useState<Point | null>({ x: 150, y: 150 });
  const [destination, setDestination] = useState<Point | null>({ x: 200, y: 500 });
  const [settingMode, setSettingMode] = useState<'pickup' | 'destination'>('pickup');
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const [showCancelReason, setShowCancelReason] = useState(false);
  const [selectedReason, setSelectedReason] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const cancellationReasons = [
    "Wait time too long",
    "Driver too far away",
    "Found another ride",
    "Changed my mind",
    "Wrong address"
  ];

  const currentPaymentMethod = location.state?.paymentMethod || 'visa';

  const handleMapClick = (e: MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    
    const rect = svgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 400;
    const y = ((e.clientY - rect.top) / rect.height) * 800;

    if (settingMode === 'pickup') {
      setPickup({ x, y });
      setSettingMode('destination');
    } else {
      setDestination({ x, y });
      setSettingMode('pickup');
    }
  };

  const handleCancelRequest = () => {
    setShowCancelConfirm(false);
    setShowCancelReason(true);
  };

  const handleFinalizeCancellation = () => {
    console.log('Ride cancelled. Reason:', selectedReason);
    // In a real app, we would send this to the backend
    setPickup(null);
    setDestination(null);
    setShowCancelReason(false);
    setSelectedReason(null);
    setSettingMode('pickup');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex-1 relative flex flex-col overflow-hidden"
    >
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {/* Mock Map Background */}
      <div className="absolute inset-0 bg-gray-100 dark:bg-ladybug-dark/95 overflow-hidden transition-colors duration-300">
        <svg 
          ref={svgRef}
          className="w-full h-full opacity-40 cursor-crosshair" 
          viewBox="0 0 400 800"
          onClick={handleMapClick}
        >
          {/* Grid lines */}
          <path d="M0 100 L400 150 M0 300 L400 250 M100 0 L150 800 M300 0 L250 800" stroke={theme === 'dark' ? '#fff' : '#000'} strokeWidth="1" fill="none" opacity="0.1" />
          
          {/* Route Line */}
          {pickup && destination && (
            <motion.path 
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              d={`M${pickup.x} ${pickup.y} Q${(pickup.x + destination.x) / 2 + 50} ${(pickup.y + destination.y) / 2} ${destination.x} ${destination.y}`} 
              stroke="#00D084" 
              strokeWidth="4" 
              fill="none" 
              strokeDasharray="8 4" 
            />
          )}

          {/* Pickup Marker */}
          {pickup && (
            <motion.circle 
              drag
              dragConstraints={svgRef}
              dragElastic={0}
              dragMomentum={false}
              onDragEnd={(_, info) => {
                if (!svgRef.current) return;
                const rect = svgRef.current.getBoundingClientRect();
                const newX = pickup.x + (info.offset.x / rect.width) * 400;
                const newY = pickup.y + (info.offset.y / rect.height) * 800;
                setPickup({ x: Math.max(0, Math.min(400, newX)), y: Math.max(0, Math.min(800, newY)) });
              }}
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0 }}
              animate={{ scale: 1, cx: pickup.x, cy: pickup.y, x: 0, y: 0 }}
              r="12" 
              fill="#00D084" 
              className="drop-shadow-lg cursor-grab active:cursor-grabbing z-30"
            />
          )}

          {/* Destination Marker */}
          {destination && (
            <motion.circle 
              drag
              dragConstraints={svgRef}
              dragElastic={0}
              dragMomentum={false}
              onDragEnd={(_, info) => {
                if (!svgRef.current) return;
                const rect = svgRef.current.getBoundingClientRect();
                const newX = destination.x + (info.offset.x / rect.width) * 400;
                const newY = destination.y + (info.offset.y / rect.height) * 800;
                setDestination({ x: Math.max(0, Math.min(400, newX)), y: Math.max(0, Math.min(800, newY)) });
              }}
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0 }}
              animate={{ scale: 1, cx: destination.x, cy: destination.y, x: 0, y: 0 }}
              r="12" 
              fill={theme === 'dark' ? '#fff' : '#0B1527'} 
              className="drop-shadow-lg cursor-grab active:cursor-grabbing z-30"
            />
          )}
        </svg>
        
        {/* Map UI Elements */}
        <div className="absolute top-12 left-6 flex flex-col gap-3 z-20">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="w-10 h-10 bg-white dark:bg-ladybug-dark/80 dark:text-white rounded-full shadow-lg flex items-center justify-center transition-colors"
          >
            <Menu size={20} />
          </button>
          <button 
            onClick={toggleTheme}
            className="w-10 h-10 bg-white dark:bg-ladybug-dark/80 dark:text-white rounded-full shadow-lg flex items-center justify-center transition-colors"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>
        
        <div className="absolute top-12 right-6 flex flex-col gap-3 z-20">
          <button className="w-10 h-10 bg-white dark:bg-ladybug-dark/80 dark:text-white rounded-full shadow-lg flex items-center justify-center transition-colors">
            <Search size={20} />
          </button>
          <button 
            onClick={() => navigate('/history')}
            className="w-10 h-10 bg-white dark:bg-ladybug-dark/80 dark:text-white rounded-full shadow-lg flex items-center justify-center transition-colors"
          >
            <Clock size={20} />
          </button>
        </div>

        {/* Floating Mode Indicator */}
        <div className="absolute top-28 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20">
          <div className="bg-white/90 dark:bg-ladybug-dark/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-md flex items-center gap-2 border border-gray-100 dark:border-gray-800 transition-colors">
            {settingMode === 'pickup' ? (
              <>
                <div className="w-2 h-2 rounded-full bg-ladybug-green animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider dark:text-white">Tap to set Pickup</span>
              </>
            ) : (
              <>
                <div className="w-2 h-2 rounded-full bg-ladybug-dark dark:bg-white animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider dark:text-white">Tap to set Destination</span>
              </>
            )}
          </div>
          {pickup && destination && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-ladybug-dark/80 dark:bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm transition-colors"
            >
              <span className="text-[10px] text-white dark:text-ladybug-dark font-medium">Drag markers to adjust</span>
            </motion.div>
          )}
        </div>
      </div>

      {/* Bottom Sheet */}
      <div className="mt-auto bg-white dark:bg-ladybug-dark rounded-t-[40px] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] p-6 z-10 transition-colors duration-300">
        <div className="w-12 h-1 bg-gray-200 dark:bg-gray-800 rounded-full mx-auto mb-6" />
        
        <div className="flex justify-between mb-8">
          <VehicleOption 
            type="economy" 
            label="Economy" 
            icon={<Car size={20} />} 
            selected={selectedType === 'economy'} 
            onClick={() => setSelectedType('economy')} 
          />
          <VehicleOption 
            type="luxury" 
            label="Luxury" 
            icon={<User size={20} />} 
            selected={selectedType === 'luxury'} 
            onClick={() => setSelectedType('luxury')} 
          />
          <VehicleOption 
            type="family" 
            label="Family" 
            icon={<Users size={20} />} 
            selected={selectedType === 'family'} 
            onClick={() => setSelectedType('family')} 
          />
        </div>

        <div className="flex items-center justify-between mb-6 px-2">
          <div className="flex items-center gap-3">
            {currentPaymentMethod === 'visa' ? (
              <>
                <div className="w-10 h-6 bg-ladybug-dark dark:bg-gray-800 rounded flex items-center justify-center text-[10px] text-white font-bold italic">
                  VISA
                </div>
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">•••• 0990</span>
              </>
            ) : (
              <>
                <div className="w-10 h-6 bg-ladybug-green rounded flex items-center justify-center text-white">
                  <Smartphone size={14} />
                </div>
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">+254 712 ••• 456</span>
              </>
            )}
          </div>
          <button 
            onClick={() => navigate('/payment-methods')}
            className="text-ladybug-green text-sm font-semibold"
          >
            Change
          </button>
        </div>

        {pickup && destination && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 px-4 py-3 bg-ladybug-gray dark:bg-gray-900 rounded-2xl flex items-center justify-between border border-gray-100 dark:border-gray-800 transition-colors"
          >
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Estimated Fare</span>
              <span className="text-xs text-gray-500 dark:text-gray-600">Based on current traffic</span>
            </div>
            <div className="text-right">
              <span className="text-lg font-bold text-ladybug-dark dark:text-white">
                ${(Math.sqrt(Math.pow(destination.x - pickup.x, 2) + Math.pow(destination.y - pickup.y, 2)) * (selectedType === 'luxury' ? 0.08 : selectedType === 'family' ? 0.06 : 0.04) * 0.9).toFixed(2)} - ${(Math.sqrt(Math.pow(destination.x - pickup.x, 2) + Math.pow(destination.y - pickup.y, 2)) * (selectedType === 'luxury' ? 0.08 : selectedType === 'family' ? 0.06 : 0.04) * 1.1).toFixed(2)}
              </span>
            </div>
          </motion.div>
        )}

        <div className="flex flex-col gap-3">
          <button 
            onClick={() => navigate('/location-select')}
            className="w-full bg-ladybug-dark dark:bg-white dark:text-ladybug-dark text-white py-4 rounded-full font-semibold hover:bg-opacity-90 transition-all active:scale-95"
          >
            Send Request
          </button>
          
          {pickup && destination && (
            <button 
              onClick={() => setShowCancelConfirm(true)}
              className="w-full bg-gray-100 dark:bg-gray-900 dark:text-white text-ladybug-dark py-4 rounded-full font-semibold hover:bg-gray-200 dark:hover:bg-gray-800 transition-all active:scale-95"
            >
              Cancel Request
            </button>
          )}
        </div>
      </div>

      {/* Cancel Confirmation Modal */}
      <AnimatePresence>
        {showCancelConfirm && (
          <div className="absolute inset-0 z-50 flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-ladybug-dark rounded-[32px] p-8 w-full max-w-xs shadow-2xl text-center border dark:border-gray-800"
            >
              <div className="w-16 h-16 bg-red-50 dark:bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Navigation size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2 dark:text-white">Cancel Ride?</h3>
              <p className="text-gray-400 dark:text-gray-500 text-sm mb-8">
                Are you sure you want to cancel your ride request?
              </p>
              <div className="flex flex-col gap-3">
                <button 
                  onClick={handleCancelRequest}
                  className="w-full bg-red-500 text-white py-4 rounded-full font-semibold hover:bg-red-600 transition-all active:scale-95"
                >
                  Yes, Cancel
                </button>
                <button 
                  onClick={() => setShowCancelConfirm(false)}
                  className="w-full bg-gray-100 dark:bg-gray-900 dark:text-white text-ladybug-dark py-4 rounded-full font-semibold hover:bg-gray-200 dark:hover:bg-gray-800 transition-all active:scale-95"
                >
                  No, Keep
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Cancellation Reason Modal */}
      <AnimatePresence>
        {showCancelReason && (
          <div className="absolute inset-0 z-[60] flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-ladybug-dark rounded-[32px] p-8 w-full max-w-xs shadow-2xl border dark:border-gray-800"
            >
              <h3 className="text-xl font-bold mb-4 dark:text-white text-center">Why cancel?</h3>
              <p className="text-gray-400 dark:text-gray-500 text-sm mb-6 text-center">
                Please select a reason for cancelling your ride.
              </p>
              
              <div className="flex flex-col gap-2 mb-8">
                {cancellationReasons.map((reason) => (
                  <button
                    key={reason}
                    onClick={() => setSelectedReason(reason)}
                    className={cn(
                      "w-full py-3 px-4 rounded-xl text-sm font-medium transition-all text-left border",
                      selectedReason === reason 
                        ? "bg-ladybug-green/10 border-ladybug-green text-ladybug-green" 
                        : "bg-gray-50 dark:bg-gray-900 border-transparent dark:border-gray-800 text-gray-600 dark:text-gray-400"
                    )}
                  >
                    {reason}
                  </button>
                ))}
              </div>

              <div className="flex flex-col gap-3">
                <button 
                  onClick={handleFinalizeCancellation}
                  disabled={!selectedReason}
                  className="w-full bg-ladybug-dark dark:bg-white dark:text-ladybug-dark text-white py-4 rounded-full font-semibold hover:bg-opacity-90 transition-all active:scale-95 disabled:opacity-50"
                >
                  Confirm Cancellation
                </button>
                <button 
                  onClick={() => {
                    setShowCancelReason(false);
                    setSelectedReason(null);
                  }}
                  className="w-full bg-gray-100 dark:bg-gray-900 dark:text-white text-ladybug-dark py-4 rounded-full font-semibold hover:bg-gray-200 dark:hover:bg-gray-800 transition-all active:scale-95"
                >
                  Back
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function VehicleOption({ type, label, icon, selected, onClick }: { type: string, label: string, icon: ReactNode, selected: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-2 p-4 rounded-2xl transition-all w-[30%]",
        selected ? "bg-ladybug-gray dark:bg-gray-900 border-2 border-ladybug-green" : "bg-white dark:bg-ladybug-dark border-2 border-transparent"
      )}
    >
      <div className={cn("w-10 h-10 rounded-full flex items-center justify-center transition-colors", selected ? "bg-ladybug-green text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-400")}>
        {icon}
      </div>
      <span className={cn("text-xs font-semibold transition-colors", selected ? "text-ladybug-dark dark:text-white" : "text-gray-400")}>{label}</span>
    </button>
  );
}
