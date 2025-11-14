import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useAuth } from '@/providers/AuthProvider';
import { useMenu } from '@/providers/MenuProvider';
import { useAttendance } from '@/providers/AttendanceProvider';
import { useBilling } from '@/providers/BillingProvider';
import { format } from 'date-fns';
import { Coffee, UtensilsCrossed, Moon, CheckCircle2, AlertCircle } from 'lucide-react-native';

export default function CustomerHome() {
  const { currentUser } = useAuth();
  const { getMenuForDate } = useMenu();
  const { isMarked } = useAttendance();
  const { getCustomerBills, getUnreadCount } = useBilling();

  const today = new Date();
  const todayMenu = getMenuForDate(today);
  
  const customerBills = currentUser ? getCustomerBills(currentUser.id) : [];
  const pendingBills = customerBills.filter(b => !b.paid);
  const unreadCount = currentUser ? getUnreadCount(currentUser.id) : 0;

  const breakfastMarked = currentUser ? isMarked(currentUser.id, today, 'breakfast') : false;
  const lunchMarked = currentUser ? isMarked(currentUser.id, today, 'lunch') : false;
  const dinnerMarked = currentUser ? isMarked(currentUser.id, today, 'dinner') : false;

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Hello, {currentUser?.name?.split(' ')[0] || 'Guest'}!</Text>
          <Text style={styles.subtitle}>{format(today, 'EEEE, MMM dd, yyyy')}</Text>
        </View>

        {pendingBills.length > 0 && (
          <View style={styles.alertCard}>
            <AlertCircle size={24} color="#FF6B35" />
            <View style={{ flex: 1 }}>
              <Text style={styles.alertTitle}>Pending Payment</Text>
              <Text style={styles.alertText}>
                You have {pendingBills.length} pending bill{pendingBills.length > 1 ? 's' : ''}
              </Text>
            </View>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today&apos;s Attendance</Text>
          
          <View style={styles.attendanceGrid}>
            {todayMenu.breakfast.length > 0 && (
              <View style={[styles.attendanceCard, breakfastMarked && styles.attendanceCardMarked]}>
                <Coffee size={24} color={breakfastMarked ? '#4ECDC4' : '#999999'} />
                <Text style={[styles.attendanceLabel, breakfastMarked && styles.attendanceLabelMarked]}>
                  Breakfast
                </Text>
                {breakfastMarked && <CheckCircle2 size={20} color="#4ECDC4" />}
              </View>
            )}

            {todayMenu.lunch.length > 0 && (
              <View style={[styles.attendanceCard, lunchMarked && styles.attendanceCardMarked]}>
                <UtensilsCrossed size={24} color={lunchMarked ? '#4ECDC4' : '#999999'} />
                <Text style={[styles.attendanceLabel, lunchMarked && styles.attendanceLabelMarked]}>
                  Lunch
                </Text>
                {lunchMarked && <CheckCircle2 size={20} color="#4ECDC4" />}
              </View>
            )}

            {todayMenu.dinner.length > 0 && (
              <View style={[styles.attendanceCard, dinnerMarked && styles.attendanceCardMarked]}>
                <Moon size={24} color={dinnerMarked ? '#4ECDC4' : '#999999'} />
                <Text style={[styles.attendanceLabel, dinnerMarked && styles.attendanceLabelMarked]}>
                  Dinner
                </Text>
                {dinnerMarked && <CheckCircle2 size={20} color="#4ECDC4" />}
              </View>
            )}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today&apos;s Menu</Text>
          
          {todayMenu.breakfast.length > 0 && (
            <View style={styles.menuSection}>
              <View style={styles.mealHeader}>
                <Coffee size={18} color="#FF6B35" />
                <Text style={styles.mealTitle}>Breakfast</Text>
              </View>
              {todayMenu.breakfast.map(item => (
                <View key={item.id} style={styles.menuItem}>
                  <Text style={styles.menuItemName}>{item.name}</Text>
                  <Text style={styles.menuItemRate}>₹{item.rate}</Text>
                </View>
              ))}
            </View>
          )}

          {todayMenu.lunch.length > 0 && (
            <View style={styles.menuSection}>
              <View style={styles.mealHeader}>
                <UtensilsCrossed size={18} color="#4ECDC4" />
                <Text style={styles.mealTitle}>Lunch</Text>
              </View>
              {todayMenu.lunch.map(item => (
                <View key={item.id} style={styles.menuItem}>
                  <Text style={styles.menuItemName}>{item.name}</Text>
                  <Text style={styles.menuItemRate}>₹{item.rate}</Text>
                </View>
              ))}
            </View>
          )}

          {todayMenu.dinner.length > 0 && (
            <View style={styles.menuSection}>
              <View style={styles.mealHeader}>
                <Moon size={18} color="#95E1D3" />
                <Text style={styles.mealTitle}>Dinner</Text>
              </View>
              {todayMenu.dinner.map(item => (
                <View key={item.id} style={styles.menuItem}>
                  <Text style={styles.menuItemName}>{item.name}</Text>
                  <Text style={styles.menuItemRate}>₹{item.rate}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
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
  greeting: {
    fontSize: 32,
    fontWeight: '700' as const,
    color: '#1A1A1A',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#666666',
  },
  alertCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFF5F0',
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FFE5DC',
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#FF6B35',
    marginBottom: 2,
  },
  alertText: {
    fontSize: 14,
    color: '#666666',
  },
  section: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    marginTop: 8,
    padding: 20,
    borderRadius: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: '#1A1A1A',
    marginBottom: 16,
  },
  attendanceGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  attendanceCard: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    alignItems: 'center',
    gap: 8,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  attendanceCardMarked: {
    backgroundColor: '#F0FFFE',
    borderColor: '#4ECDC4',
  },
  attendanceLabel: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: '#666666',
  },
  attendanceLabelMarked: {
    color: '#4ECDC4',
  },
  menuSection: {
    marginBottom: 20,
  },
  mealHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  mealTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#1A1A1A',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  menuItemName: {
    fontSize: 15,
    color: '#666666',
  },
  menuItemRate: {
    fontSize: 15,
    fontWeight: '600' as const,
    color: '#1A1A1A',
  },
});
