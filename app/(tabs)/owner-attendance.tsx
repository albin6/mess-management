import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useAuth } from '@/providers/AuthProvider';
import { useAttendance } from '@/providers/AttendanceProvider';
import { useMenu } from '@/providers/MenuProvider';
import { format } from 'date-fns';
import { Check, X } from 'lucide-react-native';
import { MealType } from '@/constants/types';

export default function OwnerAttendance() {
  const { customers } = useAuth();
  const { markAttendance, isMarked } = useAttendance();
  const { getMenuForDate } = useMenu();
  const [selectedMeal, setSelectedMeal] = useState<MealType>('lunch');
  const [selectedDate] = useState(new Date());

  const menu = getMenuForDate(selectedDate);
  const dateStr = format(selectedDate, 'yyyy-MM-dd');

  const handleToggleAttendance = async (customerId: string) => {
    const marked = isMarked(customerId, selectedDate, selectedMeal);
    await markAttendance(customerId, selectedDate, selectedMeal, !marked);
  };

  const getMealMenuItems = () => {
    switch (selectedMeal) {
      case 'breakfast':
        return menu.breakfast;
      case 'lunch':
        return menu.lunch;
      case 'dinner':
        return menu.dinner;
      default:
        return [];
    }
  };

  const menuItems = getMealMenuItems();
  const totalRate = menuItems.reduce((sum, item) => sum + item.rate, 0);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mark Attendance</Text>
        <Text style={styles.subtitle}>{format(selectedDate, 'EEEE, MMM dd, yyyy')}</Text>
      </View>

      <View style={styles.mealSelector}>
        <TouchableOpacity
          style={[styles.mealButton, selectedMeal === 'breakfast' && styles.mealButtonActive]}
          onPress={() => setSelectedMeal('breakfast')}
        >
          <Text style={[styles.mealButtonText, selectedMeal === 'breakfast' && styles.mealButtonTextActive]}>
            Breakfast
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.mealButton, selectedMeal === 'lunch' && styles.mealButtonActive]}
          onPress={() => setSelectedMeal('lunch')}
        >
          <Text style={[styles.mealButtonText, selectedMeal === 'lunch' && styles.mealButtonTextActive]}>
            Lunch
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.mealButton, selectedMeal === 'dinner' && styles.mealButtonActive]}
          onPress={() => setSelectedMeal('dinner')}
        >
          <Text style={[styles.mealButtonText, selectedMeal === 'dinner' && styles.mealButtonTextActive]}>
            Dinner
          </Text>
        </TouchableOpacity>
      </View>

      {menuItems.length > 0 ? (
        <>
          <View style={styles.menuCard}>
            <Text style={styles.menuTitle}>Today&apos;s Menu</Text>
            {menuItems.map(item => (
              <View key={item.id} style={styles.menuItem}>
                <Text style={styles.menuItemName}>{item.name}</Text>
                <Text style={styles.menuItemRate}>₹{item.rate}</Text>
              </View>
            ))}
            <View style={styles.totalRow}>
              <Text style={styles.totalText}>Total</Text>
              <Text style={styles.totalAmount}>₹{totalRate}</Text>
            </View>
          </View>

          <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
            <View style={styles.listHeader}>
              <Text style={styles.listHeaderText}>Customers</Text>
              <Text style={styles.listHeaderCount}>{customers.length}</Text>
            </View>
            {customers.map(customer => {
              const marked = isMarked(customer.id, selectedDate, selectedMeal);
              return (
                <TouchableOpacity
                  key={customer.id}
                  style={styles.customerCard}
                  onPress={() => handleToggleAttendance(customer.id)}
                >
                  <View>
                    <Text style={styles.customerName}>{customer.name}</Text>
                    <Text style={styles.customerPhone}>{customer.phone}</Text>
                  </View>
                  <View style={[styles.statusBadge, marked && styles.statusBadgeActive]}>
                    {marked ? (
                      <Check size={20} color="#FFFFFF" />
                    ) : (
                      <X size={20} color="#999999" />
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
            <View style={{ height: 20 }} />
          </ScrollView>
        </>
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>No menu available for this meal</Text>
          <Text style={styles.emptyStateSubtext}>Sunday is a holiday</Text>
        </View>
      )}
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
  mealSelector: {
    flexDirection: 'row',
    padding: 16,
    gap: 8,
  },
  mealButton: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  mealButtonActive: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  mealButtonText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: '#666666',
  },
  mealButtonTextActive: {
    color: '#FFFFFF',
  },
  menuCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 16,
    borderRadius: 12,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#1A1A1A',
    marginBottom: 12,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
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
  totalText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#1A1A1A',
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: '#FF6B35',
  },
  list: {
    flex: 1,
    paddingHorizontal: 16,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  listHeaderText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#1A1A1A',
  },
  listHeaderCount: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: '#666666',
  },
  customerCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  customerName: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#1A1A1A',
    marginBottom: 4,
  },
  customerPhone: {
    fontSize: 13,
    color: '#666666',
  },
  statusBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusBadgeActive: {
    backgroundColor: '#4ECDC4',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: '#1A1A1A',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
  },
});
