import createContextHook from '@nkzw/create-context-hook';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, UserRole } from '@/constants/types';
import { MOCK_OWNER, MOCK_CUSTOMERS } from '@/constants/mockData';

const AUTH_STORAGE_KEY = 'mess_auth_user';
const USERS_STORAGE_KEY = 'mess_users';

export const [AuthProvider, useAuth] = createContextHook(() => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [allUsers, setAllUsers] = useState<User[]>([]);

  useEffect(() => {
    loadAuthData();
  }, []);

  async function loadAuthData() {
    try {
      const [userJson, usersJson] = await Promise.all([
        AsyncStorage.getItem(AUTH_STORAGE_KEY),
        AsyncStorage.getItem(USERS_STORAGE_KEY),
      ]);

      if (usersJson) {
        setAllUsers(JSON.parse(usersJson));
      } else {
        const defaultUsers = [MOCK_OWNER, ...MOCK_CUSTOMERS];
        setAllUsers(defaultUsers);
        await AsyncStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(defaultUsers));
      }

      if (userJson) {
        setCurrentUser(JSON.parse(userJson));
      } else {
        setCurrentUser(MOCK_OWNER);
        await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(MOCK_OWNER));
      }
    } catch (error) {
      console.error('Error loading auth data:', error);
    } finally {
      setIsLoading(false);
    }
  }

  async function switchUser(userId: string) {
    const user = allUsers.find(u => u.id === userId);
    if (user) {
      setCurrentUser(user);
      await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    }
  }

  async function switchRole(role: UserRole) {
    const user = allUsers.find(u => u.role === role);
    if (user) {
      await switchUser(user.id);
    }
  }

  async function addCustomer(customer: User) {
    const updated = [...allUsers, customer];
    setAllUsers(updated);
    await AsyncStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updated));
  }

  return {
    currentUser,
    isLoading,
    allUsers,
    customers: allUsers.filter(u => u.role === 'customer'),
    switchUser,
    switchRole,
    addCustomer,
  };
});
