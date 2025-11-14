import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useAuth } from '@/providers/AuthProvider';
import { useBilling } from '@/providers/BillingProvider';
import { CheckCircle2, Clock, TrendingUp, Users as UsersIcon } from 'lucide-react-native';
import { format } from 'date-fns';

export default function OwnerPayments() {
  const { customers } = useAuth();
  const { bills, getPendingBills, getCustomerBills } = useBilling();

  const pendingBills = getPendingBills();
  const paidBills = bills.filter(b => b.paid);
  const totalPending = pendingBills.reduce((sum, b) => sum + b.totalAmount, 0);
  const totalCollected = paidBills.reduce((sum, b) => sum + b.totalAmount, 0);

  const getCustomerStatus = (customerId: string) => {
    const customerBills = getCustomerBills(customerId);
    const pending = customerBills.filter(b => !b.paid);
    return {
      hasPending: pending.length > 0,
      pendingAmount: pending.reduce((sum, b) => sum + b.totalAmount, 0),
      totalBills: customerBills.length,
    };
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Payments</Text>
        <Text style={styles.subtitle}>Track customer payments</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={[styles.statCard, { backgroundColor: '#FFD93D' }]}>
          <Clock size={24} color="#1A1A1A" />
          <Text style={[styles.statNumber, { color: '#1A1A1A' }]}>₹{totalPending}</Text>
          <Text style={[styles.statLabel, { color: '#1A1A1A' }]}>Pending</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: '#4ECDC4' }]}>
          <CheckCircle2 size={24} color="#FFFFFF" />
          <Text style={styles.statNumber}>₹{totalCollected}</Text>
          <Text style={styles.statLabel}>Collected</Text>
        </View>
      </View>

      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Customer Status</Text>
          <View style={styles.badge}>
            <UsersIcon size={14} color="#666666" />
            <Text style={styles.badgeText}>{customers.length}</Text>
          </View>
        </View>

        {customers.map(customer => {
          const status = getCustomerStatus(customer.id);
          return (
            <View key={customer.id} style={styles.customerCard}>
              <View style={styles.customerInfo}>
                <Text style={styles.customerName}>{customer.name}</Text>
                <Text style={styles.customerPhone}>{customer.phone}</Text>
                {status.totalBills > 0 && (
                  <Text style={styles.billCount}>{status.totalBills} bill{status.totalBills > 1 ? 's' : ''}</Text>
                )}
              </View>
              <View style={styles.statusContainer}>
                {status.hasPending ? (
                  <>
                    <Text style={styles.pendingAmount}>₹{status.pendingAmount}</Text>
                    <View style={styles.pendingBadge}>
                      <Text style={styles.pendingBadgeText}>Pending</Text>
                    </View>
                  </>
                ) : status.totalBills > 0 ? (
                  <View style={styles.paidBadge}>
                    <CheckCircle2 size={16} color="#4ECDC4" />
                    <Text style={styles.paidBadgeText}>Paid</Text>
                  </View>
                ) : (
                  <Text style={styles.noBillsText}>No bills</Text>
                )}
              </View>
            </View>
          );
        })}

        {bills.length > 0 && (
          <>
            <View style={[styles.sectionHeader, { marginTop: 24 }]}>
              <Text style={styles.sectionTitle}>Recent Bills</Text>
            </View>
            {bills.slice(0, 10).map(bill => {
              const customer = customers.find(c => c.id === bill.customerId);
              return (
                <View key={bill.id} style={styles.billCard}>
                  <View style={styles.billInfo}>
                    <Text style={styles.billCustomer}>{customer?.name || 'Unknown'}</Text>
                    <Text style={styles.billDate}>
                      {format(new Date(bill.generatedAt), 'MMM dd, yyyy')}
                    </Text>
                    <Text style={styles.billBreakdown}>
                      B: {bill.breakfastCount} | L: {bill.lunchCount} | D: {bill.dinnerCount}
                    </Text>
                  </View>
                  <View style={styles.billAmount}>
                    <Text style={styles.billTotal}>₹{bill.totalAmount}</Text>
                    {bill.paid ? (
                      <View style={styles.paidBadge}>
                        <CheckCircle2 size={14} color="#4ECDC4" />
                        <Text style={[styles.paidBadgeText, { fontSize: 12 }]}>Paid</Text>
                      </View>
                    ) : (
                      <View style={styles.pendingBadge}>
                        <Text style={[styles.pendingBadgeText, { fontSize: 12 }]}>Pending</Text>
                      </View>
                    )}
                  </View>
                </View>
              );
            })}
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600' as const,
    color: '#666666',
  },
  customerCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  customerInfo: {
    flex: 1,
    gap: 4,
  },
  customerName: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#1A1A1A',
  },
  customerPhone: {
    fontSize: 13,
    color: '#666666',
  },
  billCount: {
    fontSize: 12,
    color: '#999999',
  },
  statusContainer: {
    alignItems: 'flex-end',
    gap: 6,
  },
  pendingAmount: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: '#FF6B35',
  },
  pendingBadge: {
    backgroundColor: '#FFE5DC',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  pendingBadgeText: {
    fontSize: 11,
    fontWeight: '600' as const,
    color: '#FF6B35',
  },
  paidBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#E0F7F4',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  paidBadgeText: {
    fontSize: 11,
    fontWeight: '600' as const,
    color: '#4ECDC4',
  },
  noBillsText: {
    fontSize: 13,
    color: '#999999',
  },
  billCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  billInfo: {
    flex: 1,
    gap: 4,
  },
  billCustomer: {
    fontSize: 15,
    fontWeight: '600' as const,
    color: '#1A1A1A',
  },
  billDate: {
    fontSize: 12,
    color: '#666666',
  },
  billBreakdown: {
    fontSize: 11,
    color: '#999999',
    fontWeight: '500' as const,
  },
  billAmount: {
    alignItems: 'flex-end',
    gap: 6,
  },
  billTotal: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: '#1A1A1A',
  },
});
