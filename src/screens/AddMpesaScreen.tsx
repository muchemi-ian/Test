import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, Smartphone, Check, AlertCircle } from 'lucide-react';
import { useState, ChangeEvent } from 'react';
import { cn } from '../lib/utils';

export default function AddMpesaScreen() {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [touched, setTouched] = useState(false);

  // Kenyan mobile numbers are 9 digits (e.g., 712345678)
  const isValid = /^[0-9]{9}$/.test(phoneNumber.replace(/\s/g, ''));

  const handlePhoneChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 9);
    setPhoneNumber(value);
  };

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
        <h2 className="text-lg font-bold dark:text-white transition-colors">Add M-Pesa</h2>
      </div>

      <div className="flex-1 flex flex-col items-center pt-10">
        <div className="w-24 h-24 bg-ladybug-green rounded-[32px] flex items-center justify-center text-white shadow-xl mb-10">
          <Smartphone size={48} />
        </div>

        <h3 className="text-xl font-bold mb-2 dark:text-white transition-colors">M-Pesa Number</h3>
        <p className="text-gray-400 dark:text-gray-500 text-sm text-center mb-10 transition-colors">
          Enter your M-Pesa registered phone number<br />to receive payment prompts.
        </p>

        <div className="w-full space-y-6">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider transition-colors">Phone Number</label>
            <div className={cn(
              "flex items-center gap-3 border-b py-3 transition-colors",
              touched && !isValid ? "border-red-500" : "border-gray-200 dark:border-gray-800 focus-within:border-ladybug-green"
            )}>
              <span className="font-bold text-ladybug-dark dark:text-ladybug-green transition-colors">+254</span>
              <input 
                type="tel" 
                placeholder="712 345 678" 
                value={phoneNumber}
                onChange={handlePhoneChange}
                onBlur={() => setTouched(true)}
                className="flex-1 outline-none font-medium text-lg bg-transparent dark:text-white transition-colors"
              />
              {touched && !isValid && (
                <AlertCircle size={18} className="text-red-500" />
              )}
            </div>
            {touched && !isValid && (
              <p className="text-[10px] text-red-500 font-medium">Please enter a valid 9-digit mobile number</p>
            )}
          </div>

          <div className="bg-ladybug-gray dark:bg-gray-900 p-4 rounded-2xl flex gap-3 items-start transition-colors">
            <div className="w-5 h-5 bg-ladybug-green rounded-full flex items-center justify-center text-white shrink-0 mt-0.5">
              <Check size={12} strokeWidth={3} />
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed transition-colors">
              By adding this number, you agree to receive STK push notifications for ride payments.
            </p>
          </div>
        </div>
      </div>

      <button 
        onClick={() => navigate(-1)}
        disabled={!isValid}
        className="w-full bg-ladybug-dark dark:bg-white dark:text-ladybug-dark text-white py-4 rounded-full font-semibold hover:bg-opacity-90 transition-all active:scale-95 disabled:opacity-50 disabled:active:scale-100 mt-8"
      >
        Save M-Pesa Number
      </button>
    </motion.div>
  );
}
