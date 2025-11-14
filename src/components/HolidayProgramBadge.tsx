import { Calendar, Beaker } from 'lucide-react';
import { useState, useEffect } from 'react';

interface HolidayProgramBadgeProps {
  onClick: () => void;
}

export function HolidayProgramBadge({ onClick }: HolidayProgramBadgeProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [daysUntil, setDaysUntil] = useState(0);

  useEffect(() => {
    const programStartDate = new Date('2025-11-10');
    const programEndDate = new Date('2025-11-21');
    const today = new Date();
    const days = Math.ceil((programStartDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    setDaysUntil(days);

    const isProgramPeriod = today >= programStartDate && today <= programEndDate;
    const isUpcoming = days > 0 && days <= 30;

    if (isUpcoming || isProgramPeriod) {
      setIsVisible(true);
    }
  }, []);

  if (!isVisible) return null;

  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 z-50 group"
      aria-label="View Holiday Program"
    >
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-lg opacity-50 animate-pulse" />

        <div className="relative flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
          <div className="relative">
            <Beaker className="w-6 h-6" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full" />
          </div>

          <div className="text-left hidden sm:block">
            <div className="text-sm font-bold whitespace-nowrap">Holiday Program</div>
            <div className="text-xs opacity-90 whitespace-nowrap">
              {daysUntil > 0 ? `Starting in ${daysUntil} days` : 'Now in Session!'}
            </div>
          </div>

          <Calendar className="w-5 h-5" />
        </div>
      </div>

      <div className="absolute -top-12 right-0 bg-slate-900 text-cyan-400 px-4 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
        Click to view details
        <div className="absolute bottom-0 right-6 w-3 h-3 bg-slate-900 transform translate-y-1/2 rotate-45" />
      </div>
    </button>
  );
}
