import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useMenu } from '@/providers/MenuProvider';
import { format } from 'date-fns';
import { ChevronRight, Calendar as CalendarIcon } from 'lucide-react-native';
import { DAYS_OF_WEEK, DayOfWeek } from '@/constants/types';

export default function OwnerMenu() {
  const { weeklyMenu } = useMenu();
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>('monday');

  const dayMenu = weeklyMenu[selectedDay];
  const totalBreakfast = dayMenu.breakfast.reduce((sum, item) => sum + item.rate, 0);
  const totalLunch = dayMenu.lunch.reduce((sum, item) => sum + item.rate, 0);
  const totalDinner = dayMenu.dinner.reduce((sum, item) => sum + item.rate, 0);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Menu Management</Text>
        <Text style={styles.subtitle}>Manage weekly menu</Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.daySelector}>
        {DAYS_OF_WEEK.map(day => {
          const isSelected = selectedDay === day;
          const isHoliday = day === 'sunday';
          return (
            <TouchableOpacity
              key={day}
              style={[
                styles.dayButton,
                isSelected && styles.dayButtonActive,
                isHoliday && styles.dayButtonHoliday,
              ]}
              onPress={() => setSelectedDay(day)}
            >
              <Text style={[styles.dayButtonText, isSelected && styles.dayButtonTextActive]}>
                {day.charAt(0).toUpperCase() + day.slice(1, 3)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.dayHeader}>
          <Text style={styles.dayTitle}>
            {selectedDay.charAt(0).toUpperCase() + selectedDay.slice(1)}
          </Text>
          {selectedDay === 'sunday' && (
            <View style={styles.holidayBadge}>
              <Text style={styles.holidayBadgeText}>Holiday</Text>
            </View>
          )}
        </View>

        {selectedDay === 'sunday' ? (
          <View style={styles.holidayMessage}>
            <CalendarIcon size={48} color="#E0E0E0" />
            <Text style={styles.holidayMessageText}>No meals on Sunday</Text>
            <Text style={styles.holidayMessageSubtext}>Sunday is a holiday</Text>
          </View>
        ) : (
          <>
            {dayMenu.breakfast.length > 0 && (
              <View style={styles.mealSection}>
                <View style={styles.mealHeader}>
                  <Text style={styles.mealTitle}>Breakfast</Text>
                  <Text style={styles.mealTotal}>₹{totalBreakfast}</Text>
                </View>
                {dayMenu.breakfast.map(item => (
                  <View key={item.id} style={styles.menuItemCard}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.menuItemName}>{item.name}</Text>
                      {item.description && (
                        <Text style={styles.menuItemDescription}>{item.description}</Text>
                      )}
                    </View>
                    <View style={styles.menuItemRate}>
                      <Text style={styles.rateText}>₹{item.rate}</Text>
                    </View>
                  </View>
                ))}
              </View>
            )}

            {dayMenu.lunch.length > 0 && (
              <View style={styles.mealSection}>
                <View style={styles.mealHeader}>
                  <Text style={styles.mealTitle}>Lunch</Text>
                  <Text style={styles.mealTotal}>₹{totalLunch}</Text>
                </View>
                {dayMenu.lunch.map(item => (
                  <View key={item.id} style={styles.menuItemCard}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.menuItemName}>{item.name}</Text>
                      {item.description && (
                        <Text style={styles.menuItemDescription}>{item.description}</Text>
                      )}
                    </View>
                    <View style={styles.menuItemRate}>
                      <Text style={styles.rateText}>₹{item.rate}</Text>
                    </View>
                  </View>
                ))}
              </View>
            )}

            {dayMenu.dinner.length > 0 && (
              <View style={styles.mealSection}>
                <View style={styles.mealHeader}>
                  <Text style={styles.mealTitle}>Dinner</Text>
                  <Text style={styles.mealTotal}>₹{totalDinner}</Text>
                </View>
                {dayMenu.dinner.map(item => (
                  <View key={item.id} style={styles.menuItemCard}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.menuItemName}>{item.name}</Text>
                      {item.description && (
                        <Text style={styles.menuItemDescription}>{item.description}</Text>
                      )}
                    </View>
                    <View style={styles.menuItemRate}>
                      <Text style={styles.rateText}>₹{item.rate}</Text>
                    </View>
                  </View>
                ))}
              </View>
            )}

            <View style={styles.totalCard}>
              <Text style={styles.totalLabel}>Daily Total</Text>
              <Text style={styles.totalAmount}>
                ₹{totalBreakfast + totalLunch + totalDinner}
              </Text>
            </View>
          </>
        )}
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
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 32,
    fontWeight: '700' as const,
    color: '#1A1A1A',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#666666',
  },
  daySelector: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  dayButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 8,
    borderRadius: 12,
    backgroundColor: '#F8F9FA',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  dayButtonActive: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  dayButtonHoliday: {
    opacity: 0.5,
  },
  dayButtonText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: '#666666',
  },
  dayButtonTextActive: {
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  dayHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  dayTitle: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: '#1A1A1A',
  },
  holidayBadge: {
    backgroundColor: '#FFE5DC',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  holidayBadgeText: {
    fontSize: 12,
    fontWeight: '600' as const,
    color: '#FF6B35',
  },
  holidayMessage: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  holidayMessageText: {
    fontSize: 20,
    fontWeight: '600' as const,
    color: '#1A1A1A',
    marginTop: 16,
    marginBottom: 4,
  },
  holidayMessageSubtext: {
    fontSize: 14,
    color: '#666666',
  },
  mealSection: {
    marginBottom: 24,
  },
  mealHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  mealTitle: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: '#FF6B35',
  },
  mealTotal: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: '#4ECDC4',
  },
  menuItemCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    alignItems: 'center',
  },
  menuItemName: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#1A1A1A',
    marginBottom: 2,
  },
  menuItemDescription: {
    fontSize: 13,
    color: '#666666',
  },
  menuItemRate: {
    backgroundColor: '#F8F9FA',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  rateText: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: '#1A1A1A',
  },
  totalCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#4ECDC4',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: '#1A1A1A',
  },
  totalAmount: {
    fontSize: 28,
    fontWeight: '700' as const,
    color: '#4ECDC4',
  },
});
