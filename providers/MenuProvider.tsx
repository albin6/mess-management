import createContextHook from '@nkzw/create-context-hook';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { WeeklyMenu, SpecificDayMenu, DayMenu, DayOfWeek } from '@/constants/types';
import { DEFAULT_WEEKLY_MENU } from '@/constants/mockData';
import { formatDate, getDayOfWeek } from '@/utils/dateUtils';

const WEEKLY_MENU_KEY = 'mess_weekly_menu';
const SPECIFIC_MENUS_KEY = 'mess_specific_menus';

export const [MenuProvider, useMenu] = createContextHook(() => {
  const [weeklyMenu, setWeeklyMenu] = useState<WeeklyMenu>(DEFAULT_WEEKLY_MENU);
  const [specificMenus, setSpecificMenus] = useState<SpecificDayMenu[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadMenuData();
  }, []);

  async function loadMenuData() {
    try {
      const [weeklyJson, specificJson] = await Promise.all([
        AsyncStorage.getItem(WEEKLY_MENU_KEY),
        AsyncStorage.getItem(SPECIFIC_MENUS_KEY),
      ]);

      if (weeklyJson) {
        setWeeklyMenu(JSON.parse(weeklyJson));
      } else {
        await AsyncStorage.setItem(WEEKLY_MENU_KEY, JSON.stringify(DEFAULT_WEEKLY_MENU));
      }

      if (specificJson) {
        setSpecificMenus(JSON.parse(specificJson));
      }
    } catch (error) {
      console.error('Error loading menu data:', error);
    } finally {
      setIsLoading(false);
    }
  }

  function getMenuForDate(date: Date): DayMenu {
    const dateStr = formatDate(date);
    const specificMenu = specificMenus.find(m => m.date === dateStr);
    
    if (specificMenu) {
      return specificMenu.menu;
    }
    
    const dayOfWeek = getDayOfWeek(date) as DayOfWeek;
    return weeklyMenu[dayOfWeek];
  }

  async function updateWeeklyMenu(day: DayOfWeek, menu: DayMenu) {
    const updated = { ...weeklyMenu, [day]: menu };
    setWeeklyMenu(updated);
    await AsyncStorage.setItem(WEEKLY_MENU_KEY, JSON.stringify(updated));
  }

  async function updateSpecificDayMenu(date: Date, menu: DayMenu) {
    const dateStr = formatDate(date);
    const existing = specificMenus.findIndex(m => m.date === dateStr);
    
    let updated: SpecificDayMenu[];
    if (existing >= 0) {
      updated = [...specificMenus];
      updated[existing] = { date: dateStr, menu };
    } else {
      updated = [...specificMenus, { date: dateStr, menu }];
    }
    
    setSpecificMenus(updated);
    await AsyncStorage.setItem(SPECIFIC_MENUS_KEY, JSON.stringify(updated));
  }

  async function removeSpecificDayMenu(date: Date) {
    const dateStr = formatDate(date);
    const updated = specificMenus.filter(m => m.date !== dateStr);
    setSpecificMenus(updated);
    await AsyncStorage.setItem(SPECIFIC_MENUS_KEY, JSON.stringify(updated));
  }

  return {
    weeklyMenu,
    specificMenus,
    isLoading,
    getMenuForDate,
    updateWeeklyMenu,
    updateSpecificDayMenu,
    removeSpecificDayMenu,
  };
});
