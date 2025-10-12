import React from 'react';
import { Flame } from 'lucide-react';

interface ActivityCalendarProps {
  data: number[][];
}

const ActivityCalendar: React.FC<ActivityCalendarProps> = ({ data }) => {
  const getIntensityClass = (value: number) => {
    if (value === 0) return 'bg-[var(--color-off-white)]';
    if (value <= 2) return 'bg-[#666666]/20';
    if (value <= 4) return 'bg-[#666666]/40';
    if (value <= 6) return 'bg-[#666666]/60';
    return 'bg-[#666666]';
  };

  const weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

  return (
    <div className="space-y-2">
      {/* Month labels */}
      <div className="flex justify-between text-xs text-[var(--color-light-gray)] px-2">
        {months.map((month, index) => (
          <span key={index}>{month}</span>
        ))}
      </div>
      
      {/* Calendar grid */}
      <div className="flex gap-1">
        {/* Weekday labels */}
        <div className="flex flex-col gap-1 pr-2">
          {weekdays.map((day, index) => (
            <div key={index} className="h-3 flex items-center">
              <span className="text-xs text-[var(--color-light-gray)]">{day}</span>
            </div>
          ))}
        </div>
        
        {/* Activity squares */}
        <div className="flex gap-1">
          {data.map((week, weekIndex) => (
            <div key={weekIndex} className="flex flex-col gap-1">
              {week.map((day, dayIndex) => (
                <div
                  key={dayIndex}
                  className={`w-3 h-3 rounded-sm ${getIntensityClass(day)} transition-colors hover:ring-2 hover:ring-[#666666]/30`}
                  title={`${day} activities`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      
      {/* Legend */}
      <div className="flex items-center justify-between text-xs text-[var(--color-light-gray)]">
        <span>Less</span>
        <div className="flex gap-1">
          {[0, 1, 2, 3, 4].map((level) => (
            <div
              key={level}
              className={`w-3 h-3 rounded-sm ${getIntensityClass(level * 2)}`}
            />
          ))}
        </div>
        <span>More</span>
      </div>
    </div>
  );
};

export const ActivityOverview: React.FC = () => {
  // Generate random activity data for the last 6 months (26 weeks)
  const generateActivityData = () => {
    const weeks = [];
    for (let week = 0; week < 26; week++) {
      const weekData = [];
      for (let day = 0; day < 7; day++) {
        // Generate random activity level (0-8)
        const activity = Math.random() > 0.7 ? Math.floor(Math.random() * 8) : 0;
        weekData.push(activity);
      }
      weeks.push(weekData);
    }
    return weeks;
  };

  const activityData = generateActivityData();
  const currentStreak = 5; // Mock streak data

  return (
    <section className="space-y-4">
      <h3 className="text-lg font-semibold text-[var(--color-black)]">
        Study Activity
      </h3>
      
      <div className="space-y-4">
        <ActivityCalendar data={activityData} />
        
        {/* Streak indicator */}
        <div className="flex items-center gap-2 p-3 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border border-orange-100">
          <Flame className="h-5 w-5 text-orange-500" />
          <span className="text-sm font-medium text-[var(--color-black)]">
            🔥 {currentStreak}-day study streak!
          </span>
        </div>
      </div>
    </section>
  );
};