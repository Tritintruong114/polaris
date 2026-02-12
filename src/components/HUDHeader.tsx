import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, Typography, Spacing, Borders } from '../theme';

export interface HUDHeaderProps {
  date: string;
  location?: string;
  weather?: string;
  aqi?: number;
  aqiMessage?: string;
}

export const HUDHeader: React.FC<HUDHeaderProps> = ({
  date,
  location,
  weather,
  aqi,
  aqiMessage,
}) => {
  const parts: string[] = [date];
  if (location) parts.push(location);
  if (weather) parts.push(weather);
  if (aqi !== undefined) parts.push(`AQI ${aqi}${aqiMessage ? ` (${aqiMessage})` : ''}`);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{parts.join(' | ')}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: Spacing.md,
    paddingBottom: Spacing.sm,
    borderBottomWidth: Borders.width.hairline,
    borderBottomColor: colors.tabBarBorder,
  },
  text: {
    fontFamily: Typography.fontFamily.data,
    fontSize: Typography.sizes.xs,
    color: colors.textSecondary,
  },
});
