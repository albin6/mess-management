import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay, addMonths, subMonths, isSameMonth, isSameDay, isAfter, isBefore, parseISO } from 'date-fns';

export function formatDate(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

export function getDayOfWeek(date: Date): string {
  const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  return days[getDay(date)];
}

export function getCalendarDays(currentMonth: Date) {
  const start = startOfMonth(currentMonth);
  const end = endOfMonth(currentMonth);
  
  const startDay = getDay(start);
  const endDay = getDay(end);
  
  const prevMonthDays = startDay === 0 ? 0 : startDay;
  const nextMonthDays = endDay === 6 ? 0 : 6 - endDay;
  
  const prevMonth = subMonths(currentMonth, 1);
  const nextMonth = addMonths(currentMonth, 1);
  
  const prevMonthEnd = endOfMonth(prevMonth);
  const prevMonthStart = new Date(prevMonthEnd);
  prevMonthStart.setDate(prevMonthEnd.getDate() - prevMonthDays + 1);
  
  const nextMonthStart = new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 1);
  const nextMonthEnd = new Date(nextMonthStart);
  nextMonthEnd.setDate(nextMonthDays);
  
  const days = [];
  
  if (prevMonthDays > 0) {
    const prevDays = eachDayOfInterval({ start: prevMonthStart, end: prevMonthEnd });
    days.push(...prevDays.map(d => ({ date: d, isCurrentMonth: false })));
  }
  
  const currentMonthDays = eachDayOfInterval({ start, end });
  days.push(...currentMonthDays.map(d => ({ date: d, isCurrentMonth: true })));
  
  if (nextMonthDays > 0) {
    const nextDays = eachDayOfInterval({ start: nextMonthStart, end: nextMonthEnd });
    days.push(...nextDays.map(d => ({ date: d, isCurrentMonth: false })));
  }
  
  return days;
}

export function canMarkMeal(mealType: 'breakfast' | 'lunch' | 'dinner', targetDate: Date): { canMark: boolean; reason?: string } {
  const now = new Date();
  const currentHour = now.getHours();
  const currentDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const targetDateOnly = new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate());
  
  const isPast = isBefore(targetDateOnly, currentDate);
  if (isPast) {
    return { canMark: false, reason: 'Cannot mark for past dates' };
  }
  
  const isToday = isSameDay(targetDateOnly, currentDate);
  const isTomorrow = isSameDay(targetDateOnly, new Date(currentDate.getTime() + 24 * 60 * 60 * 1000));
  const isPreviousNight = isAfter(targetDateOnly, currentDate);
  
  switch (mealType) {
    case 'breakfast':
      if (isToday && currentHour >= 5) {
        return { canMark: false, reason: 'Breakfast marking closed (after 5 AM)' };
      }
      if (isTomorrow || (isToday && currentHour < 5)) {
        return { canMark: true };
      }
      if (isPreviousNight) {
        return { canMark: true };
      }
      return { canMark: false, reason: 'Can mark breakfast before 5 AM on the same day or previous night' };
      
    case 'lunch':
      if (!isToday) {
        return { canMark: false, reason: 'Can only mark lunch on the same day' };
      }
      if (currentHour >= 12) {
        return { canMark: false, reason: 'Lunch marking closed (after 12 PM)' };
      }
      return { canMark: true };
      
    case 'dinner':
      if (!isToday) {
        return { canMark: false, reason: 'Can only mark dinner on the same day' };
      }
      if (currentHour >= 15) {
        return { canMark: false, reason: 'Dinner marking closed (after 3 PM)' };
      }
      return { canMark: true };
      
    default:
      return { canMark: false, reason: 'Invalid meal type' };
  }
}
