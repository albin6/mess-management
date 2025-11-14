import createContextHook from '@nkzw/create-context-hook';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Bill, Notification } from '@/constants/types';

const BILLS_KEY = 'mess_bills';
const NOTIFICATIONS_KEY = 'mess_notifications';

export const [BillingProvider, useBilling] = createContextHook(() => {
  const [bills, setBills] = useState<Bill[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadBillingData();
  }, []);

  async function loadBillingData() {
    try {
      const [billsJson, notificationsJson] = await Promise.all([
        AsyncStorage.getItem(BILLS_KEY),
        AsyncStorage.getItem(NOTIFICATIONS_KEY),
      ]);

      if (billsJson) {
        setBills(JSON.parse(billsJson));
      }

      if (notificationsJson) {
        setNotifications(JSON.parse(notificationsJson));
      }
    } catch (error) {
      console.error('Error loading billing data:', error);
    } finally {
      setIsLoading(false);
    }
  }

  async function addBill(bill: Bill) {
    const updated = [...bills, bill];
    setBills(updated);
    await AsyncStorage.setItem(BILLS_KEY, JSON.stringify(updated));
  }

  async function markBillPaid(billId: string) {
    const updated = bills.map(b =>
      b.id === billId ? { ...b, paid: true, paidAt: new Date().toISOString() } : b
    );
    setBills(updated);
    await AsyncStorage.setItem(BILLS_KEY, JSON.stringify(updated));
  }

  async function addNotification(notification: Notification) {
    const updated = [notification, ...notifications];
    setNotifications(updated);
    await AsyncStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(updated));
  }

  async function markNotificationRead(notificationId: string) {
    const updated = notifications.map(n =>
      n.id === notificationId ? { ...n, read: true } : n
    );
    setNotifications(updated);
    await AsyncStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(updated));
  }

  function getCustomerBills(customerId: string): Bill[] {
    return bills.filter(b => b.customerId === customerId);
  }

  function getCustomerNotifications(userId: string): Notification[] {
    return notifications.filter(n => n.userId === userId);
  }

  function getUnreadCount(userId: string): number {
    return notifications.filter(n => n.userId === userId && !n.read).length;
  }

  function getPendingBills(): Bill[] {
    return bills.filter(b => !b.paid);
  }

  return {
    bills,
    notifications,
    isLoading,
    addBill,
    markBillPaid,
    addNotification,
    markNotificationRead,
    getCustomerBills,
    getCustomerNotifications,
    getUnreadCount,
    getPendingBills,
  };
});
