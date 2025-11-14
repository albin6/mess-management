export type UserRole = 'owner' | 'customer';

export type MealType = 'breakfast' | 'lunch' | 'dinner';

export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  rate: number;
}

export interface DayMenu {
  breakfast: MenuItem[];
  lunch: MenuItem[];
  dinner: MenuItem[];
}

export interface WeeklyMenu {
  monday: DayMenu;
  tuesday: DayMenu;
  wednesday: DayMenu;
  thursday: DayMenu;
  friday: DayMenu;
  saturday: DayMenu;
  sunday: DayMenu;
}

export interface SpecificDayMenu {
  date: string;
  menu: DayMenu;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
}

export interface Customer extends User {
  role: 'customer';
  monthlyRate?: number;
}

export interface NormalCustomer {
  id: string;
  name: string;
  count: number;
  ratePerMeal: number;
}

export interface AttendanceRecord {
  customerId: string;
  date: string;
  mealType: MealType;
  marked: boolean;
  markedAt?: string;
}

export interface Bill {
  id: string;
  customerId: string;
  month: string;
  year: number;
  breakfastCount: number;
  lunchCount: number;
  dinnerCount: number;
  breakfastRate: number;
  lunchRate: number;
  dinnerRate: number;
  totalAmount: number;
  paid: boolean;
  paidAt?: string;
  generatedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'bill' | 'reminder' | 'info';
  read: boolean;
  createdAt: string;
  billId?: string;
}

export const DAYS_OF_WEEK = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] as const;
export type DayOfWeek = typeof DAYS_OF_WEEK[number];
