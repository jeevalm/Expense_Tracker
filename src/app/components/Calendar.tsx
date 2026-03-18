import { useState } from 'react';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar as CalendarIcon, X } from 'lucide-react';

interface CalendarProps {
  selectedDate: Date | undefined;
  onDateSelect: (date: Date | undefined) => void;
}

export function Calendar({ selectedDate, onDateSelect }: CalendarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleDateSelect = (date: Date | undefined) => {
    onDateSelect(date);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-md transition-shadow"
      >
        <CalendarIcon className="w-4 h-4" />
        <span className="hidden sm:inline">
          {selectedDate ? selectedDate.toLocaleDateString('en-IN', { 
            day: 'numeric', 
            month: 'short', 
            year: 'numeric' 
          }) : 'Filter by Date'}
        </span>
        <span className="sm:hidden">Filter</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
              onClick={() => setIsOpen(false)}
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              className="absolute top-full mt-2 left-0 z-50 bg-white rounded-2xl shadow-2xl p-4 border-2 border-gray-100"
              style={{ minWidth: '320px' }}
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-medium">Select Date</h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <DayPicker
                mode="single"
                selected={selectedDate}
                onSelect={handleDateSelect}
                className="rdp-custom"
                modifiersClassNames={{
                  selected: 'rdp-selected',
                  today: 'rdp-today',
                }}
              />

              {selectedDate && (
                <button
                  onClick={() => {
                    onDateSelect(undefined);
                    setIsOpen(false);
                  }}
                  className="w-full mt-3 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors text-sm"
                >
                  Clear Selection
                </button>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}