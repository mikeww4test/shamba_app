import React from 'react';
import { View, Text, ViewStyle } from 'react-native';
import { colors } from '@/lib/theme';
import { useThemeStore } from '@/store/themeStore';

interface BadgeProps {
  label: string;
  variant?: 'success' | 'error' | 'warning' | 'info' | 'primary';
  size?: 'sm' | 'md' | 'lg';
  style?: ViewStyle;
}

export const Badge: React.FC<BadgeProps> = ({ label, variant = 'primary', size = 'md', style }) => {
  const isDark = useThemeStore((state) => state.isDark());
  const theme = isDark ? colors.dark : colors.light;

  const variants: any = {
    success: { bg: theme.success, text: '#FFFFFF' },
    error: { bg: theme.error, text: '#FFFFFF' },
    warning: { bg: theme.warning, text: '#FFFFFF' },
    info: { bg: theme.info, text: '#FFFFFF' },
    primary: { bg: theme.primary, text: '#FFFFFF' },
  };

  const sizes: any = {
    sm: { paddingHorizontal: 8, paddingVertical: 4, fontSize: 12 },
    md: { paddingHorizontal: 12, paddingVertical: 6, fontSize: 14 },
    lg: { paddingHorizontal: 16, paddingVertical: 8, fontSize: 16 },
  };

  const variant_style = variants[variant];
  const size_style = sizes[size];

  return (
    <View
      style={[
        {
          backgroundColor: variant_style.bg,
          borderRadius: 16,
          paddingHorizontal: size_style.paddingHorizontal,
          paddingVertical: size_style.paddingVertical,
          alignSelf: 'flex-start',
        },
        style,
      ]}
    >
      <Text style={{ fontSize: size_style.fontSize, fontWeight: '600', color: variant_style.text }}>
        {label}
      </Text>
    </View>
  );
};
