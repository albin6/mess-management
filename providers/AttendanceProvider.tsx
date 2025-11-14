import createContextHook from '@nkzw/create-context-hook';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AttendanceRecord, MealType, NormalCustomer } from '@/constants/types';
import { formatDate } from '@/utils/dateUtils';

const ATTENDANCE_KEY = 'mess_attendance';
const NORMAL_CUSTOMERS_KEY = 'mess_normal_customers';

export const [AttendanceProvider, useAttendance] = createContextHook(() => {
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [normalCustomers, setNormalCustomers] = useState<NormalCustomer[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadAttendanceData();
  }, []);

  async function loadAttendanceData() {
    try {
      const [attendanceJson, normalJson] = await Promise.all([
        AsyncStorage.getItem(ATTENDANCE_KEY),
        AsyncStorage.getItem(NORMAL_CUSTOMERS_KEY),
      ]);

      if (attendanceJson) {
        setAttendanceRecords(JSON.parse(attendanceJson));
      }

      if (normalJson) {
        setNormalCustomers(JSON.parse(normalJson));
      }
    } catch (error) {
      console.error('Error loading attendance data:', error);
    } finally {
      setIsLoading(false);
    }
  }

  function getAttendance(customerId: string, date: Date, mealType: MealType): AttendanceRecord | undefined {
    const dateStr = formatDate(date);
    return attendanceRecords.find(
      r => r.customerId === customerId && r.date === dateStr && r.mealType === mealType
    );
  }

  function isMarked(customerId: string, date: Date, mealType: MealType): boolean {
    const record = getAttendance(customerId, date, mealType);
    return record?.marked ?? false;
  }

  async function markAttendance(customerId: string, date: Date, mealType: MealType, marked: boolean) {
    const dateStr = formatDate(date);
    const existing = attendanceRecords.findIndex(
      r => r.customerId === customerId && r.date === dateStr && r.mealType === mealType
    );

    let updated: AttendanceRecord[];
    const record: AttendanceRecord = {
      customerId,
      date: dateStr,
      mealType,
      marked,
      markedAt: new Date().toISOString(),
    };

    if (existing >= 0) {
      updated = [...attendanceRecords];
      updated[existing] = record;
    } else {
      updated = [...attendanceRecords, record];
    }

    setAttendanceRecords(updated);
    await AsyncStorage.setItem(ATTENDANCE_KEY, JSON.stringify(updated));
  }

  function getAttendanceForDate(date: Date, mealType: MealType): AttendanceRecord[] {
    const dateStr = formatDate(date);
    return attendanceRecords.filter(r => r.date === dateStr && r.mealType === mealType);
  }

  function getCustomerAttendance(customerId: string, startDate: Date, endDate: Date) {
    const startStr = formatDate(startDate);
    const endStr = formatDate(endDate);
    
    return attendanceRecords.filter(
      r => r.customerId === customerId && r.date >= startStr && r.date <= endStr && r.marked
    );
  }

  async function addNormalCustomer(customer: NormalCustomer) {
    const updated = [...normalCustomers, customer];
    setNormalCustomers(updated);
    await AsyncStorage.setItem(NORMAL_CUSTOMERS_KEY, JSON.stringify(updated));
  }

  async function updateNormalCustomerCount(customerId: string, count: number) {
    const updated = normalCustomers.map(c => 
      c.id === customerId ? { ...c, count } : c
    );
    setNormalCustomers(updated);
    await AsyncStorage.setItem(NORMAL_CUSTOMERS_KEY, JSON.stringify(updated));
  }

  async function removeNormalCustomer(customerId: string) {
    const updated = normalCustomers.filter(c => c.id !== customerId);
    setNormalCustomers(updated);
    await AsyncStorage.setItem(NORMAL_CUSTOMERS_KEY, JSON.stringify(updated));
  }

  return {
    attendanceRecords,
    normalCustomers,
    isLoading,
    getAttendance,
    isMarked,
    markAttendance,
    getAttendanceForDate,
    getCustomerAttendance,
    addNormalCustomer,
    updateNormalCustomerCount,
    removeNormalCustomer,
  };
});
