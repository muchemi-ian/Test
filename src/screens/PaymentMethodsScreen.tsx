import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, CreditCard, Smartphone, Check, Plus } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';

export default function PaymentMethodsScreen() {
  const navigate = useNavigate();
  const [selectedMethod, setSelectedMethod] = useState<'visa' | 'mpesa'>('visa');

  const methods = [
    {
      id: 'visa',
      name: 'Visa Card',
      detail: '•••• 0990',
      icon: <CreditCard size={20} />,
      color: 'bg-ladybug-dark'
    },
    {
      id: 'mpesa',
      name: 'M-Pesa',
      detail: '+254 712 ••• 456',
      icon: <Smartphone size={20} />,
      color: 'bg-ladybug-green'
    }
  ];

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      className="flex-1 bg-ladybug-gray dark:bg-ladybug-dark flex flex-col transition-colors duration-300"
    >
      <div className="p-6 bg-white dark:bg-ladybug-dark border-b border-gray-100 dark:border-gray-800 flex items-center gap-4 transition-colors">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 dark:text-white transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-lg font-bold dark:text-white transition-colors">Payment Methods</h2>
      </div>

      <div className="flex-1 p-6 space-y-4">
        {methods.map((method) => (
          <button
            key={method.id}
            onClick={() => setSelectedMethod(method.id as any)}
            className={cn(
              "w-full bg-white dark:bg-gray-900 p-5 rounded-3xl flex items-center justify-between shadow-sm border-2 transition-all",
              selectedMethod === method.id ? "border-ladybug-green" : "border-transparent dark:border-gray-800"
            )}
          >
            <div className="flex items-center gap-4">
              <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center text-white", method.color)}>
                {method.icon}
              </div>
              <div className="text-left">
                <div className="font-bold text-sm dark:text-white transition-colors">{method.name}</div>
                <div className="text-xs text-gray-400 dark:text-gray-500 transition-colors">{method.detail}</div>
              </div>
            </div>
            {selectedMethod === method.id && (
              <div className="w-6 h-6 bg-ladybug-green rounded-full flex items-center justify-center text-white">
                <Check size={14} strokeWidth={3} />
              </div>
            )}
          </button>
        ))}

        <button 
          onClick={() => navigate('/add-mpesa')}
          className="w-full bg-white dark:bg-gray-900 p-5 rounded-3xl flex items-center gap-4 shadow-sm border-2 border-dashed border-gray-200 dark:border-gray-800 text-gray-400 dark:text-gray-600 hover:border-ladybug-green hover:text-ladybug-green transition-all"
        >
          <div className="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-gray-800 flex items-center justify-center transition-colors">
            <Plus size={20} />
          </div>
          <div className="font-bold text-sm">Add New M-Pesa Number</div>
        </button>
      </div>

      <div className="p-6">
        <button 
          onClick={() => navigate('/map', { state: { paymentMethod: selectedMethod } })}
          className="w-full bg-ladybug-dark dark:bg-white dark:text-ladybug-dark text-white py-4 rounded-full font-semibold hover:bg-opacity-90 transition-all active:scale-95"
        >
          Confirm Payment Method
        </button>
      </div>
    </motion.div>
  );
}
