import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { adminCopy } from '@/src/features/admin/config/adminCopy';
import { colors } from '@/src/styles/colors';

type AdminFabProps = {
  onPress?: () => void;
};

export const AdminFab: React.FC<AdminFabProps> = ({ onPress }) => {
  return (
    <Pressable
      onPress={onPress}
      style={styles.fab}
      accessibilityRole="button"
      accessibilityLabel={adminCopy.fab.accessibilityLabel}
    >
      <Ionicons name="add" size={28} color={colors.textOnDark} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 32,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.brandPrimary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
