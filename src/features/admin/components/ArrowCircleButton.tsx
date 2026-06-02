import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { colors } from '@/src/styles/colors';

type ArrowCircleButtonProps = {
  onPress?: () => void;
  accessibilityLabel?: string;
};

export const ArrowCircleButton: React.FC<ArrowCircleButtonProps> = ({
  onPress,
  accessibilityLabel = 'Ver detalhes',
}) => {
  return (
    <Pressable
      onPress={onPress}
      style={styles.button}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
    >
      <Ionicons name="arrow-forward" size={16} color={colors.headerBackground} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
