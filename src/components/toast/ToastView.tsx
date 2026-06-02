import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { ToastItem, ToastVariant } from '@/src/components/toast/types';
import { colors } from '@/src/styles/colors';

type ToastViewProps = {
  toast: ToastItem | null;
  onDismiss: () => void;
};

type VariantStyle = {
  icon: keyof typeof Ionicons.glyphMap;
  accent: string;
  iconBg: string;
  border: string;
};

const VARIANT_STYLES: Record<ToastVariant, VariantStyle> = {
  success: {
    icon: 'checkmark-circle',
    accent: colors.brandPrimary,
    iconBg: colors.brandPrimarySoft,
    border: 'rgba(122, 148, 130, 0.5)',
  },
  error: {
    icon: 'close-circle',
    accent: '#F87171',
    iconBg: 'rgba(248, 113, 113, 0.15)',
    border: 'rgba(248, 113, 113, 0.45)',
  },
  warning: {
    icon: 'alert-circle',
    accent: '#FBBF24',
    iconBg: 'rgba(251, 191, 36, 0.15)',
    border: 'rgba(251, 191, 36, 0.45)',
  },
  info: {
    icon: 'information-circle',
    accent: '#93C5FD',
    iconBg: 'rgba(147, 197, 253, 0.12)',
    border: 'rgba(147, 197, 253, 0.35)',
  },
};

const DEFAULT_TITLES: Record<ToastVariant, string> = {
  success: 'Sucesso',
  error: 'Erro',
  warning: 'Atenção',
  info: 'Informação',
};

export const ToastView: React.FC<ToastViewProps> = ({ toast, onDismiss }) => {
  const insets = useSafeAreaInsets();
  const translateY = useRef(new Animated.Value(-24)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!toast) return;

    translateY.setValue(-24);
    opacity.setValue(0);

    Animated.parallel([
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
        friction: 8,
        tension: 80,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 180,
        useNativeDriver: true,
      }),
    ]).start();
  }, [toast, opacity, translateY]);

  if (!toast) return null;

  const variantStyle = VARIANT_STYLES[toast.variant];
  const title = toast.title ?? DEFAULT_TITLES[toast.variant];

  return (
    <View
      pointerEvents="box-none"
      style={[styles.host, { paddingTop: insets.top + 8 }]}
    >
      <Animated.View style={{ opacity, transform: [{ translateY }] }}>
        <Pressable
          onPress={onDismiss}
          style={[
            styles.card,
            { borderColor: variantStyle.border },
          ]}
          accessibilityRole="alert"
          accessibilityLabel={`${title}. ${toast.message}`}
        >
          <View
            style={[
              styles.iconWrap,
              { backgroundColor: variantStyle.iconBg },
            ]}
          >
            <Ionicons
              name={variantStyle.icon}
              size={22}
              color={variantStyle.accent}
            />
          </View>

          <View style={styles.textWrap}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.message}>{toast.message}</Text>
          </View>

          <Pressable
            onPress={onDismiss}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel="Fechar aviso"
          >
            <Ionicons name="close" size={18} color={colors.textMuted} />
          </Pressable>
        </Pressable>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  host: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 9999,
    paddingHorizontal: 16,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 14,
    borderWidth: 1,
    backgroundColor: '#2A2A2A',
    paddingVertical: 14,
    paddingHorizontal: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrap: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textOnDark,
    marginBottom: 2,
  },
  message: {
    fontSize: 13,
    lineHeight: 18,
    color: colors.textMuted,
  },
});
