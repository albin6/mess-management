import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useAuth } from '@/providers/AuthProvider';
import { useMenu } from '@/providers/MenuProvider';
import { useAttendance } from '@/providers/AttendanceProvider';
import { useBilling } from '@/providers/BillingProvider';
import { format } from 'date-fns';
import { Users, ChefHat, CreditCard, TrendingUp } from 'lucide-react-native';

export default function OwnerHome() {
  const { customers } = useAuth();
  const { getMenuForDate } = useMenu();
  const { attendanceRecords, normalCustomers } = useAttendance();
  const { getPendingBills } = useBilling();

  const today = new Date();
  const todayMenu = getMenuForDate(today);
  const todayAttendance = attendanceRecords.filter(r => r.date === format(today, 'yyyy-MM-dd') && r.marked);
  const pendingBills = getPendingBills();

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Dashboard</Text>
          <Text style={styles.subtitle}>{format(today, 'EEEE, MMM dd, yyyy')}</Text>
        </View>

        <View style={styles.statsGrid}>
          <View style={[styles.statCard, { backgroundColor: '#FF6B35' }]}>
            <Users size={32} color="#FFFFFF" />
            <Text style={styles.statNumber}>{customers.length}</Text>
            <Text style={styles.statLabel}>Total Customers</Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: '#4ECDC4' }]}>
            <ChefHat size={32} color="#FFFFFF" />
            <Text style={styles.statNumber}>{todayAttendance.length}</Text>
            <Text style={styles.statLabel}>Today&apos;s Meals</Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: '#FFD93D' }]}>
            <CreditCard size={32} color="#1A1A1A" />
            <Text style={[styles.statNumber, { color: '#1A1A1A' }]}>{pendingBills.length}</Text>
            <Text style={[styles.statLabel, { color: '#1A1A1A' }]}>Pending Bills</Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: '#95E1D3' }]}>
            <TrendingUp size={32} color="#1A1A1A" />
            <Text style={[styles.statNumber, { color: '#1A1A1A' }]}>{normalCustomers.reduce((sum, c) => sum + c.count, 0)}</Text>
            <Text style={[styles.statLabel, { color: '#1A1A1A' }]}>Normal Customers</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today&apos;s Menu</Text>
          
          {todayMenu.breakfast.length > 0 && (
            <View style={styles.mealSection}>
              <Text style={styles.mealTitle}>Breakfast</Text>
              {todayMenu.breakfast.map(item => (
                <View key={item.id} style={styles.menuItem}>
                  <Text style={styles.menuItemName}>{item.name}</Text>
                  <Text style={styles.menuItemRate}>₹{item.rate}</Text>
                </View>
              ))}
            </View>
          )}

          {todayMenu.lunch.length > 0 && (
            <View style={styles.mealSection}>
              <Text style={styles.mealTitle}>Lunch</Text>
              {todayMenu.lunch.map(item => (
                <View key={item.id} style={styles.menuItem}>
                  <Text style={styles.menuItemName}>{item.name}</Text>
                  <Text style={styles.menuItemRate}>₹{item.rate}</Text>
                </View>
              ))}
            </View>
          )}

          {todayMenu.dinner.length > 0 && (
            <View style={styles.mealSection}>
              <Text style={styles.mealTitle}>Dinner</Text>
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
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    gap: 12,
  },
  statCard: {
    width: '48%',
    padding: 20,
    borderRadius: 16,
    gap: 8,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: '700' as const,
    color: '#FFFFFF',
  },
  statLabel: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: '#FFFFFF',
    opacity: 0.9,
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
  mealSection: {
    marginBottom: 20,
  },
  mealTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#FF6B35',
    marginBottom: 12,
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
    color: '#1A1A1A',
  },
  menuItemRate: {
    fontSize: 15,
    fontWeight: '600' as const,
    color: '#1A1A1A',
  },
});
