import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, Calendar, DollarSign, MapPin } from 'lucide-react';
import { Ride } from '../types';

const MOCK_RIDES: Ride[] = [
  {
    id: '1',
    date: 'March 21, 2020',
    cost: 5.58,
    pickup: 'Wilson Terrace 219 W',
    destination: 'Diana Trail 115 A',
    status: 'completed',
    driver: {
      id: 'd1',
      name: 'Michael Douglas',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200',
      rating: 4.8,
      carModel: 'Toyota Prius',
      plateNumber: 'ABC-1234'
    }
  },
  {
    id: '2',
    date: 'March 18, 2020',
    cost: 12.40,
    pickup: 'Central Park',
    destination: 'Empire State Building',
    status: 'completed',
    driver: {
      id: 'd2',
      name: 'Sarah Jenkins',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
      rating: 4.9,
      carModel: 'Honda Civic',
      plateNumber: 'XYZ-5678'
    }
  },
  {
    id: '3',
    date: 'March 15, 2020',
    cost: 8.25,
    pickup: 'Times Square',
    destination: 'Brooklyn Bridge',
    status: 'completed',
    driver: {
      id: 'd3',
      name: 'Robert Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
      rating: 4.7,
      carModel: 'Ford Fusion',
      plateNumber: 'LMN-9012'
    }
  }
];

export default function RideHistoryScreen() {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      className="flex-1 bg-ladybug-gray dark:bg-ladybug-dark flex flex-col transition-colors duration-300"
    >
      <div className="p-6 bg-white dark:bg-ladybug-dark border-b border-gray-100 dark:border-gray-800 flex items-center gap-4 sticky top-0 z-10 transition-colors">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 dark:text-white transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-lg font-bold dark:text-white transition-colors">Ride History</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
        {MOCK_RIDES.map((ride) => (
          <motion.div 
            key={ride.id}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-white dark:bg-gray-900 rounded-3xl p-5 shadow-sm border border-gray-50 dark:border-gray-800 transition-colors"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gray-50 dark:border-gray-800 transition-colors">
                  <img 
                    src={ride.driver.avatar} 
                    alt={ride.driver.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h3 className="font-bold text-sm dark:text-white transition-colors">{ride.driver.name}</h3>
                  <p className="text-[10px] text-gray-400 dark:text-gray-500 font-medium uppercase tracking-wider transition-colors">{ride.driver.carModel} • {ride.driver.plateNumber}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-ladybug-green font-bold text-lg transition-colors">${ride.cost.toFixed(2)}</div>
                <div className="text-[10px] text-gray-400 dark:text-gray-500 font-medium transition-colors">{ride.date}</div>
              </div>
            </div>

            <div className="space-y-3 relative pl-4">
              <div className="absolute left-0 top-1.5 bottom-1.5 w-0.5 bg-gray-100 dark:bg-gray-800 transition-colors" />
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-ladybug-dark dark:bg-white mt-1 shrink-0 z-10 transition-colors" />
                <div className="text-xs text-gray-600 dark:text-gray-400 truncate transition-colors">{ride.pickup}</div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-ladybug-green mt-1 shrink-0 z-10 transition-colors" />
                <div className="text-xs text-gray-600 dark:text-gray-400 truncate transition-colors">{ride.destination}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
