import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useAuth } from '@/providers/AuthProvider';
import { useMenu } from '@/providers/MenuProvider';
import { useAttendance } from '@/providers/AttendanceProvider';
import { format, addMonths, subMonths } from 'date-fns';
import { ChevronLeft, ChevronRight, Coffee, UtensilsCrossed, Moon } from 'lucide-react-native';
import { getCalendarDays, canMarkMeal } from '@/utils/dateUtils';
import { MealType } from '@/constants/types';

export default function CustomerCalendar() {
  const { currentUser } = useAuth();
  const { getMenuForDate } = useMenu();
  const { markAttendance, isMarked } = useAttendance();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const days = getCalendarDays(currentMonth);
  const selectedMenu = getMenuForDate(selectedDate);

  const handlePrevMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const handleToggleMeal = async (mealType: MealType) => {
    if (!currentUser) return;

    const validation = canMarkMeal(mealType, selectedDate);
    if (!validation.canMark) {
      Alert.alert('Cannot Mark', validation.reason || 'Cannot mark this meal');
      return;
    }

    const marked = isMarked(currentUser.id, selectedDate, mealType);
    await markAttendance(currentUser.id, selectedDate, mealType, !marked);
  };

  const getMealItems = (mealType: MealType) => {
    switch (mealType) {
      case 'breakfast':
        return selectedMenu.breakfast;
      case 'lunch':
        return selectedMenu.lunch;
      case 'dinner':
        return selectedMenu.dinner;
      default:
        return [];
    }
  };

  const getMealIcon = (mealType: MealType) => {
    switch (mealType) {
      case 'breakfast':
        return Coffee;
      case 'lunch':
        return UtensilsCrossed;
      case 'dinner':
        return Moon;
      default:
        return UtensilsCrossed;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.monthSelector}>
          <TouchableOpacity onPress={handlePrevMonth} style={styles.monthButton}>
            <ChevronLeft size={24} color="#1A1A1A" />
          </TouchableOpacity>
          <Text style={styles.monthText}>{format(currentMonth, 'MMMM yyyy')}</Text>
          <TouchableOpacity onPress={handleNextMonth} style={styles.monthButton}>
            <ChevronRight size={24} color="#1A1A1A" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.calendar}>
        <View style={styles.weekDays}>
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
            <Text key={index} style={styles.weekDayText}>{day}</Text>
          ))}
        </View>
        <View style={styles.daysGrid}>
          {days.map((day, index) => {
            const isSelected = format(day.date, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd');
            const isToday = format(day.date, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');
            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.dayCell,
                  !day.isCurrentMonth && styles.dayCellInactive,
                  isSelected && styles.dayCellSelected,
                  isToday && styles.dayCellToday,
                ]}
                onPress={() => setSelectedDate(day.date)}
              >
                <Text
                  style={[
                    styles.dayText,
                    !day.isCurrentMonth && styles.dayTextInactive,
                    isSelected && styles.dayTextSelected,
                    isToday && styles.dayTextToday,
                  ]}
                >
                  {format(day.date, 'd')}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <ScrollView style={styles.menuSection} showsVerticalScrollIndicator={false}>
        <View style={styles.menuHeader}>
          <Text style={styles.menuTitle}>{format(selectedDate, 'EEEE, MMM dd')}</Text>
          <Text style={styles.menuSubtitle}>Tap to mark your attendance</Text>
        </View>

        {(['breakfast', 'lunch', 'dinner'] as MealType[]).map(mealType => {
          const items = getMealItems(mealType);
          if (items.length === 0) return null;

          const marked = currentUser ? isMarked(currentUser.id, selectedDate, mealType) : false;
          const validation = canMarkMeal(mealType, selectedDate);
          const Icon = getMealIcon(mealType);

          return (
            <TouchableOpacity
              key={mealType}
              style={[styles.mealCard, marked && styles.mealCardMarked]}
              onPress={() => handleToggleMeal(mealType)}
              disabled={!validation.canMark}
            >
              <View style={styles.mealHeader}>
                <View style={styles.mealTitleRow}>
                  <Icon size={20} color={marked ? '#4ECDC4' : '#666666'} />
                  <Text style={[styles.mealType, marked && styles.mealTypeMarked]}>
                    {mealType.charAt(0).toUpperCase() + mealType.slice(1)}
                  </Text>
                </View>
                {marked && (
                  <View style={styles.markedBadge}>
                    <Text style={styles.markedBadgeText}>Marked</Text>
                  </View>
                )}
                {!validation.canMark && (
                  <View style={styles.lockedBadge}>
                    <Text style={styles.lockedBadgeText}>Locked</Text>
                  </View>
                )}
              </View>
              
              <View style={styles.menuItems}>
                {items.map(item => (
                  <View key={item.id} style={styles.menuItemRow}>
                    <Text style={styles.menuItemName}>{item.name}</Text>
                    <Text style={styles.menuItemRate}>\u20b9{item.rate}</Text>
                  </View>
                ))}
                <View style={styles.totalRow}>
                  <Text style={styles.totalLabel}>Total</Text>
                  <Text style={styles.totalValue}>
                    \u20b9{items.reduce((sum, item) => sum + item.rate, 0)}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: 20,
    paddingBottom: 16,
  },
  monthSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  monthButton: {
    padding: 8,
  },
  monthText: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: '#1A1A1A',
  },
  calendar: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  weekDays: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 12,
  },
  weekDayText: {
    width: 40,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '600' as const,
    color: '#666666',
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: '14.28%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  dayCellInactive: {
    opacity: 0.3,
  },
  dayCellSelected: {
    backgroundColor: '#4ECDC4',
  },
  dayCellToday: {
    borderWidth: 2,
    borderColor: '#FF6B35',
  },
  dayText: {
    fontSize: 14,
    color: '#1A1A1A',
  },
  dayTextInactive: {
    color: '#999999',
  },
  dayTextSelected: {
    color: '#FFFFFF',
    fontWeight: '700' as const,
  },
  dayTextToday: {
    color: '#FF6B35',
    fontWeight: '600' as const,
  },
  menuSection: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  menuHeader: {
    marginBottom: 16,
  },
  menuTitle: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: '#1A1A1A',
    marginBottom: 4,
  },
  menuSubtitle: {
    fontSize: 14,
    color: '#666666',
  },
  mealCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  mealCardMarked: {
    borderColor: '#4ECDC4',
    backgroundColor: '#F0FFFE',
  },
  mealHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  mealTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  mealType: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: '#1A1A1A',
  },
  mealTypeMarked: {
    color: '#4ECDC4',
  },
  markedBadge: {
    backgroundColor: '#4ECDC4',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  markedBadgeText: {
    fontSize: 11,
    fontWeight: '600' as const,
    color: '#FFFFFF',
  },
  lockedBadge: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  lockedBadgeText: {
    fontSize: 11,
    fontWeight: '600' as const,
    color: '#999999',
  },
  menuItems: {
    gap: 8,
  },
  menuItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  menuItemName: {
    fontSize: 14,
    color: '#666666',
  },
  menuItemRate: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: '#1A1A1A',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#1A1A1A',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: '#4ECDC4',
  },
});
