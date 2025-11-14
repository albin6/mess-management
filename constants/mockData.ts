import { WeeklyMenu, Customer, User } from './types';

export const MOCK_OWNER: User = {
  id: 'owner-1',
  name: 'Rajesh Kumar',
  email: 'rajesh@mess.com',
  phone: '+91 9876543210',
  role: 'owner',
};

export const MOCK_CUSTOMERS: Customer[] = [
  {
    id: 'customer-1',
    name: 'Amit Sharma',
    email: 'amit@example.com',
    phone: '+91 9876543211',
    role: 'customer',
    monthlyRate: 3000,
  },
  {
    id: 'customer-2',
    name: 'Priya Singh',
    email: 'priya@example.com',
    phone: '+91 9876543212',
    role: 'customer',
    monthlyRate: 3000,
  },
  {
    id: 'customer-3',
    name: 'Rahul Verma',
    email: 'rahul@example.com',
    phone: '+91 9876543213',
    role: 'customer',
    monthlyRate: 3000,
  },
];

export const DEFAULT_WEEKLY_MENU: WeeklyMenu = {
  monday: {
    breakfast: [
      { id: 'b1', name: 'Idli Sambar', description: 'Steamed rice cakes with sambar', rate: 40 },
      { id: 'b2', name: 'Tea/Coffee', rate: 10 },
    ],
    lunch: [
      { id: 'l1', name: 'Dal Rice', rate: 50 },
      { id: 'l2', name: 'Roti Sabzi', rate: 50 },
      { id: 'l3', name: 'Salad', rate: 10 },
    ],
    dinner: [
      { id: 'd1', name: 'Chapati', rate: 40 },
      { id: 'd2', name: 'Paneer Curry', rate: 60 },
      { id: 'd3', name: 'Rice', rate: 30 },
    ],
  },
  tuesday: {
    breakfast: [
      { id: 'b4', name: 'Poha', description: 'Flattened rice with spices', rate: 35 },
      { id: 'b5', name: 'Tea/Coffee', rate: 10 },
    ],
    lunch: [
      { id: 'l4', name: 'Rajma Rice', rate: 60 },
      { id: 'l5', name: 'Roti', rate: 30 },
      { id: 'l6', name: 'Curd', rate: 20 },
    ],
    dinner: [
      { id: 'd4', name: 'Chapati', rate: 40 },
      { id: 'd5', name: 'Aloo Gobi', rate: 50 },
      { id: 'd6', name: 'Dal', rate: 30 },
    ],
  },
  wednesday: {
    breakfast: [
      { id: 'b6', name: 'Upma', rate: 35 },
      { id: 'b7', name: 'Tea/Coffee', rate: 10 },
    ],
    lunch: [
      { id: 'l7', name: 'Chole Rice', rate: 60 },
      { id: 'l8', name: 'Roti', rate: 30 },
      { id: 'l9', name: 'Raita', rate: 20 },
    ],
    dinner: [
      { id: 'd7', name: 'Chapati', rate: 40 },
      { id: 'd8', name: 'Mix Veg', rate: 50 },
      { id: 'd9', name: 'Rice', rate: 30 },
    ],
  },
  thursday: {
    breakfast: [
      { id: 'b8', name: 'Paratha', rate: 45 },
      { id: 'b9', name: 'Curd', rate: 20 },
      { id: 'b10', name: 'Tea/Coffee', rate: 10 },
    ],
    lunch: [
      { id: 'l10', name: 'Dal Rice', rate: 50 },
      { id: 'l11', name: 'Roti Sabzi', rate: 50 },
      { id: 'l12', name: 'Pickle', rate: 5 },
    ],
    dinner: [
      { id: 'd10', name: 'Chapati', rate: 40 },
      { id: 'd11', name: 'Palak Paneer', rate: 70 },
      { id: 'd12', name: 'Rice', rate: 30 },
    ],
  },
  friday: {
    breakfast: [
      { id: 'b11', name: 'Dosa', rate: 40 },
      { id: 'b12', name: 'Chutney', rate: 10 },
      { id: 'b13', name: 'Tea/Coffee', rate: 10 },
    ],
    lunch: [
      { id: 'l13', name: 'Biryani', rate: 80 },
      { id: 'l14', name: 'Raita', rate: 20 },
      { id: 'l15', name: 'Salad', rate: 10 },
    ],
    dinner: [
      { id: 'd13', name: 'Chapati', rate: 40 },
      { id: 'd14', name: 'Kadai Chicken', rate: 90 },
      { id: 'd15', name: 'Rice', rate: 30 },
    ],
  },
  saturday: {
    breakfast: [
      { id: 'b14', name: 'Aloo Paratha', rate: 50 },
      { id: 'b15', name: 'Curd', rate: 20 },
      { id: 'b16', name: 'Tea/Coffee', rate: 10 },
    ],
    lunch: [
      { id: 'l16', name: 'Special Thali', rate: 100 },
      { id: 'l17', name: 'Sweet', rate: 20 },
    ],
    dinner: [
      { id: 'd16', name: 'Chapati', rate: 40 },
      { id: 'd17', name: 'Paneer Butter Masala', rate: 80 },
      { id: 'd18', name: 'Rice', rate: 30 },
    ],
  },
  sunday: {
    breakfast: [],
    lunch: [],
    dinner: [],
  },
};
