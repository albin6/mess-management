import { Tabs } from "expo-router";
import { ChefHat, Calendar, Users, CreditCard, Settings, Home } from "lucide-react-native";
import React from "react";
import { useAuth } from "@/providers/AuthProvider";

const COLORS = {
  primary: '#FF6B35',
  background: '#FFFFFF',
  text: '#1A1A1A',
  textSecondary: '#666666',
  border: '#E0E0E0',
  inactive: '#999999',
} as const;

export default function TabLayout() {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return null;
  }

  const isOwner = currentUser.role === 'owner';

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.inactive,
        headerShown: false,
        tabBarStyle: {
          backgroundColor: COLORS.background,
          borderTopColor: COLORS.border,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600' as const,
        },
      }}
    >
      {isOwner ? (
        <>
          <Tabs.Screen
            name="owner-home"
            options={{
              title: "Home",
              tabBarIcon: ({ color }) => <Home size={24} color={color} />,
            }}
          />
          <Tabs.Screen
            name="owner-menu"
            options={{
              title: "Menu",
              tabBarIcon: ({ color }) => <ChefHat size={24} color={color} />,
            }}
          />
          <Tabs.Screen
            name="owner-attendance"
            options={{
              title: "Attendance",
              tabBarIcon: ({ color }) => <Users size={24} color={color} />,
            }}
          />
          <Tabs.Screen
            name="owner-payments"
            options={{
              title: "Payments",
              tabBarIcon: ({ color }) => <CreditCard size={24} color={color} />,
            }}
          />
          <Tabs.Screen
            name="owner-settings"
            options={{
              title: "Settings",
              tabBarIcon: ({ color }) => <Settings size={24} color={color} />,
            }}
          />
        </>
      ) : (
        <>
          <Tabs.Screen
            name="customer-home"
            options={{
              title: "Home",
              tabBarIcon: ({ color }) => <Home size={24} color={color} />,
            }}
          />
          <Tabs.Screen
            name="customer-calendar"
            options={{
              title: "Calendar",
              tabBarIcon: ({ color }) => <Calendar size={24} color={color} />,
            }}
          />
          <Tabs.Screen
            name="customer-bills"
            options={{
              title: "Bills",
              tabBarIcon: ({ color }) => <CreditCard size={24} color={color} />,
            }}
          />
          <Tabs.Screen
            name="customer-settings"
            options={{
              title: "Settings",
              tabBarIcon: ({ color }) => <Settings size={24} color={color} />,
            }}
          />
        </>
      )}
      <Tabs.Screen
        name="index"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
