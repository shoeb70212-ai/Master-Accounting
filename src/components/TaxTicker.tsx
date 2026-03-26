import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { CalendarClock } from 'lucide-react';

const ALL_DEADLINES = [
  { name: 'Advance Tax Due', date: '2025-03-15' },
  { name: 'GSTR-3B Due', date: '2025-03-20' },
  { name: 'ITR Filing (Individuals)', date: '2025-07-31' },
  { name: 'Advance Tax Due', date: '2025-06-15' },
];

export function TaxTicker() {
  const upcomingDeadlines = useMemo(() => {
    const today = new Date();
    // Neutralize time to avoid time zone issues:
    today.setHours(0, 0, 0, 0);

    const ninetyDaysFromNow = new Date(today);
    ninetyDaysFromNow.setDate(today.getDate() + 90);

    return ALL_DEADLINES.filter(d => {
      const deadlineDate = new Date(d.date);
      return deadlineDate >= today && deadlineDate <= ninetyDaysFromNow;
    }).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, []);

  if (upcomingDeadlines.length === 0) return null;

  // Duplicate the array to create a seamless scrolling loop
  const tickerItems = [...upcomingDeadlines, ...upcomingDeadlines];

  return (
    <div className="bg-brand-900 text-white py-2 px-4 text-xs md:text-sm font-medium flex items-center justify-center gap-3 relative z-50 border-b border-brand-800">
      <CalendarClock className="w-4 h-4 text-brand-500" aria-hidden="true" />
      <div className="flex overflow-hidden relative w-full max-w-3xl">
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: tickerItems.length * 5,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {tickerItems.map((deadline, idx) => {
             const dateObj = new Date(deadline.date);
             const dateString = dateObj.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
             return (
               <React.Fragment key={idx}>
                 <span className="px-4">{deadline.name} on {dateString}</span>
                 <span className="px-4 text-brand-500" aria-hidden="true">•</span>
               </React.Fragment>
             );
          })}
        </motion.div>
      </div>
    </div>
  );
}
