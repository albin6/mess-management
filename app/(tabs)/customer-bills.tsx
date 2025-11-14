import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useAuth } from '@/providers/AuthProvider';
import { useBilling } from '@/providers/BillingProvider';
import { format } from 'date-fns';
import { CheckCircle2, Clock, Receipt } from 'lucide-react-native';

export default function CustomerBills() {
  const { currentUser } = useAuth();
  const { markBillPaid, getCustomerBills } = useBilling();

  const bills = currentUser ? getCustomerBills(currentUser.id) : [];
  const pendingBills = bills.filter(b => !b.paid);
  const paidBills = bills.filter(b => b.paid);
  
  const totalPending = pendingBills.reduce((sum, b) => sum + b.totalAmount, 0);
  const totalPaid = paidBills.reduce((sum, b) => sum + b.totalAmount, 0);

  const handlePayBill = async (billId: string) => {
    await markBillPaid(billId);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Bills</Text>
        <Text style={styles.subtitle}>Track your payments</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={[styles.statCard, { backgroundColor: '#FFD93D' }]}>
          <Clock size={24} color="#1A1A1A" />
          <Text style={[styles.statNumber, { color: '#1A1A1A' }]}>₹{totalPending}</Text>
          <Text style={[styles.statLabel, { color: '#1A1A1A' }]}>Pending</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: '#4ECDC4' }]}>
          <CheckCircle2 size={24} color="#FFFFFF" />
          <Text style={styles.statNumber}>₹{totalPaid}</Text>
          <Text style={styles.statLabel}>Paid</Text>
        </View>
      </View>

      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {pendingBills.length > 0 && (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Pending Bills</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{pendingBills.length}</Text>
              </View>
            </View>
            {pendingBills.map(bill => (
              <View key={bill.id} style={styles.billCard}>
                <View style={styles.billHeader}>
                  <View style={styles.billIconContainer}>
                    <Receipt size={20} color="#FF6B35" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.billMonth}>
                      {bill.month} {bill.year}
                    </Text>
                    <Text style={styles.billDate}>
                      Generated: {format(new Date(bill.generatedAt), 'MMM dd, yyyy')}
                    </Text>
                  </View>
                  <Text style={styles.billAmount}>₹{bill.totalAmount}</Text>
                </View>
                
                <View style={styles.billBreakdown}>
                  <View style={styles.breakdownRow}>
                    <Text style={styles.breakdownLabel}>Breakfast: {bill.breakfastCount}x</Text>
                    <Text style={styles.breakdownValue}>₹{bill.breakfastCount * bill.breakfastRate}</Text>
                  </View>
                  <View style={styles.breakdownRow}>
                    <Text style={styles.breakdownLabel}>Lunch: {bill.lunchCount}x</Text>
                    <Text style={styles.breakdownValue}>₹{bill.lunchCount * bill.lunchRate}</Text>
                  </View>
                  <View style={styles.breakdownRow}>
                    <Text style={styles.breakdownLabel}>Dinner: {bill.dinnerCount}x</Text>
                    <Text style={styles.breakdownValue}>₹{bill.dinnerCount * bill.dinnerRate}</Text>
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.payButton}
                  onPress={() => handlePayBill(bill.id)}
                >
                  <Text style={styles.payButtonText}>Mark as Paid</Text>
                </TouchableOpacity>
              </View>
            ))}
          </>
        )}

        {paidBills.length > 0 && (
          <>
            <View style={[styles.sectionHeader, pendingBills.length > 0 && { marginTop: 24 }]}>
              <Text style={styles.sectionTitle}>Paid Bills</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{paidBills.length}</Text>
              </View>
            </View>
            {paidBills.map(bill => (
              <View key={bill.id} style={[styles.billCard, styles.billCardPaid]}>
                <View style={styles.billHeader}>
                  <View style={[styles.billIconContainer, { backgroundColor: '#E0F7F4' }]}>
                    <CheckCircle2 size={20} color="#4ECDC4" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.billMonth}>
                      {bill.month} {bill.year}
                    </Text>
                    <Text style={styles.billDate}>
                      Paid: {bill.paidAt ? format(new Date(bill.paidAt), 'MMM dd, yyyy') : 'N/A'}
                    </Text>
                  </View>
                  <Text style={styles.billAmount}>₹{bill.totalAmount}</Text>
                </View>
                
                <View style={styles.billBreakdown}>
                  <View style={styles.breakdownRow}>
                    <Text style={styles.breakdownLabel}>Breakfast: {bill.breakfastCount}x</Text>
                    <Text style={styles.breakdownValue}>₹{bill.breakfastCount * bill.breakfastRate}</Text>
                  </View>
                  <View style={styles.breakdownRow}>
                    <Text style={styles.breakdownLabel}>Lunch: {bill.lunchCount}x</Text>
                    <Text style={styles.breakdownValue}>₹{bill.lunchCount * bill.lunchRate}</Text>
                  </View>
                  <View style={styles.breakdownRow}>
                    <Text style={styles.breakdownLabel}>Dinner: {bill.dinnerCount}x</Text>
                    <Text style={styles.breakdownValue}>₹{bill.dinnerCount * bill.dinnerRate}</Text>
                  </View>
                </View>
              </View>
            ))}
          </>
        )}

        {bills.length === 0 && (
          <View style={styles.emptyState}>
            <Receipt size={48} color="#E0E0E0" />
            <Text style={styles.emptyStateText}>No bills yet</Text>
            <Text style={styles.emptyStateSubtext}>Your bills will appear here</Text>
          </View>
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
  statsRow: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    padding: 20,
    borderRadius: 16,
    gap: 8,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: '#FFFFFF',
  },
  statLabel: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  list: {
    flex: 1,
    paddingHorizontal: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: '#1A1A1A',
  },
  badge: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600' as const,
    color: '#666666',
  },
  billCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  billCardPaid: {
    opacity: 0.7,
  },
  billHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 16,
  },
  billIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFE5DC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  billMonth: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#1A1A1A',
    marginBottom: 2,
  },
  billDate: {
    fontSize: 12,
    color: '#666666',
  },
  billAmount: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: '#1A1A1A',
  },
  billBreakdown: {
    gap: 8,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#F0F0F0',
    marginBottom: 16,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  breakdownLabel: {
    fontSize: 14,
    color: '#666666',
  },
  breakdownValue: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: '#1A1A1A',
  },
  payButton: {
    backgroundColor: '#4ECDC4',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  payButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#FFFFFF',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: '#1A1A1A',
    marginTop: 16,
    marginBottom: 4,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#666666',
  },
});
