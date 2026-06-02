import React from 'react';
import { StyleSheet, Text, View, type ViewStyle } from 'react-native';

import { getInitialsFromName } from '@/src/utils/getInitialsFromName';

type UserInitialsAvatarProps = {
  name: string;
  size?: number;
  style?: ViewStyle;
};

export const UserInitialsAvatar: React.FC<UserInitialsAvatarProps> = ({
  name,
  size = 40,
  style,
}) => {
  const initials = getInitialsFromName(name);
  const fontSize = size * 0.35;

  return (
    <View
      style={[
        styles.avatar,
        { width: size, height: size, borderRadius: size / 2 },
        style,
      ]}
      accessibilityLabel={`Perfil de ${name}`}
    >
      <Text style={[styles.initials, { fontSize }]}>{initials}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  avatar: {
    backgroundColor: '#3A3A3A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
