import React from 'react';
import { View, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  Target,
  GitMerge,
  Star,
  BarChart2,
  User,
} from 'lucide-react-native';
import {
  FocusScreen,
  RoadmapScreen,
  CommandScreen,
  PerformanceScreen,
  ProfileScreen,
} from '../screens';
import { colors } from '../theme';

const Tab = createBottomTabNavigator();

const ICON_SIZE = 22;
const STROKE_WIDTH = 1.5;

/**
 * Polaris 5-Tab Navigator — Executive
 * Tiêu điểm | Lộ trình | Polaris (Logo) | Hiệu suất | Hồ sơ
 */
export const TabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      initialRouteName="Focus"
      screenOptions={{
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.tabBarBorder,
          borderTopWidth: 1,
          height: 65,
          paddingTop: 10,
          paddingBottom: 10,
        },
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelStyle: {
          fontFamily: 'SpaceGrotesk_500Medium',
          fontSize: 10,
          marginTop: 4,
          textTransform: 'uppercase',
          letterSpacing: 0.5,
        },
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Focus"
        component={FocusScreen}
        options={{
          tabBarLabel: 'TIÊU ĐIỂM',
          tabBarIcon: ({ color }) => (
            <Target size={ICON_SIZE} color={color} strokeWidth={STROKE_WIDTH} />
          ),
        }}
      />

      <Tab.Screen
        name="Roadmap"
        component={RoadmapScreen}
        options={{
          tabBarLabel: 'LỘ TRÌNH',
          tabBarIcon: ({ color }) => (
            <GitMerge size={ICON_SIZE} color={color} strokeWidth={STROKE_WIDTH} />
          ),
        }}
      />

      <Tab.Screen
        name="PolarisCmd"
        component={CommandScreen}
        options={{
          tabBarLabel: () => null,
          tabBarIcon: () => (
            <View style={styles.polarisButton}>
              <Star size={24} color={colors.text} fill={colors.text} strokeWidth={1.5} />
            </View>
          ),
        }}
      />

      <Tab.Screen
        name="Performance"
        component={PerformanceScreen}
        options={{
          tabBarLabel: 'HIỆU SUẤT',
          tabBarIcon: ({ color }) => (
            <BarChart2 size={ICON_SIZE} color={color} strokeWidth={STROKE_WIDTH} />
          ),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'HỒ SƠ',
          tabBarIcon: ({ color }) => (
            <User size={ICON_SIZE} color={color} strokeWidth={STROKE_WIDTH} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  polarisButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
});
