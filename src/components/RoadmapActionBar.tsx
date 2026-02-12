import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button } from './Button';
import { Spacing } from '../theme';

export interface RoadmapActionBarProps {
  onAddMilestone: () => void;
  onRerouteOptions: () => void;
}

export const RoadmapActionBar: React.FC<RoadmapActionBarProps> = ({
  onAddMilestone,
  onRerouteOptions,
}) => {
  return (
    <View style={styles.container}>
      <Button
        title="Thêm cột mốc"
        onPress={onAddMilestone}
        variant="primary"
        size="small"
        style={styles.button}
      />
      <Button
        title="Tái định tuyến"
        onPress={onRerouteOptions}
        variant="ghost"
        size="small"
        style={styles.button}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: Spacing.sm,
    padding: Spacing.md,
    paddingBottom: Spacing.lg,
    borderTopWidth: 0.5,
    borderTopColor: '#2A2A2A',
  },
  button: {
    flex: 1,
  },
});
