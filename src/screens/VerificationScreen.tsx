import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Mail, Delete } from 'lucide-react';

export default function VerificationScreen() {
  const navigate = useNavigate();
  const [code, setCode] = useState<string[]>(['5', '', '', '']);
  const [timer, setTimer] = useState(110); // 01:50

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleKeyPress = (num: string) => {
    const nextEmptyIndex = code.findIndex(c => c === '');
    if (nextEmptyIndex !== -1) {
      const newCode = [...code];
      newCode[nextEmptyIndex] = num;
      setCode(newCode);
      
      if (nextEmptyIndex === 3) {
        setTimeout(() => navigate('/map'), 500);
      }
    }
  };

  const handleDelete = () => {
    const lastFilledIndex = [...code].reverse().findIndex(c => c !== '');
    if (lastFilledIndex !== -1) {
      const actualIndex = 3 - lastFilledIndex;
      const newCode = [...code];
      newCode[actualIndex] = '';
      setCode(newCode);
    }
  };

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '-100%' }}
      className="flex-1 bg-white dark:bg-ladybug-dark flex flex-col items-center p-8 transition-colors duration-300"
    >
      <div className="mt-8 mb-8">
        <div className="w-16 h-16 bg-ladybug-dark dark:bg-gray-800 rounded-2xl flex items-center justify-center transition-colors">
          <Mail className="text-ladybug-green" size={32} />
        </div>
      </div>

      <h2 className="text-xl font-bold mb-2 dark:text-white transition-colors">Verification Code</h2>
      <p className="text-gray-500 dark:text-gray-400 text-sm text-center mb-8 transition-colors">
        Please type the verification code<br />sent to <span className="font-semibold text-ladybug-dark dark:text-ladybug-green transition-colors">+994 555 66 77</span>
      </p>

      <div className="flex gap-4 mb-4">
        {code.map((digit, i) => (
          <div 
            key={i} 
            className={`w-12 h-12 rounded-full border-2 flex items-center justify-center text-xl font-bold transition-all ${digit ? 'border-ladybug-dark dark:border-ladybug-green bg-white dark:bg-gray-900 dark:text-white' : 'border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900'}`}
          >
            {digit}
          </div>
        ))}
      </div>

      <div className="text-ladybug-dark dark:text-ladybug-green font-medium mb-12 transition-colors">{formatTime(timer)}</div>

      <div className="grid grid-cols-3 gap-x-12 gap-y-8 w-full max-w-[280px]">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <button 
            key={num} 
            onClick={() => handleKeyPress(num.toString())}
            className="text-2xl font-semibold py-2 active:scale-90 transition-transform dark:text-white transition-colors"
          >
            {num}
          </button>
        ))}
        <div />
        <button 
          onClick={() => handleKeyPress('0')}
          className="text-2xl font-semibold py-2 active:scale-90 transition-transform dark:text-white transition-colors"
        >
          0
        </button>
        <button 
          onClick={handleDelete}
          className="flex items-center justify-center py-2 active:scale-90 transition-transform dark:text-white transition-colors"
        >
          <Delete size={24} />
        </button>
      </div>
    </motion.div>
  );
}
