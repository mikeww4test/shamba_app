import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { colors, shadows } from '@/lib/theme';
import { useThemeStore } from '@/store/themeStore';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  elevation?: 'sm' | 'md' | 'lg';
  padded?: boolean;
  borderRadius?: number;
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  elevation = 'md',
  padded = true,
  borderRadius = 12,
}) => {
  const isDark = useThemeStore((state) => state.isDark());
  const theme = isDark ? colors.dark : colors.light;

  const shadowStyles: any = {
    sm: shadows.sm,
    md: shadows.md,
    lg: shadows.lg,
  };

  return (
    <View
      style={[
        {
          backgroundColor: theme.bgSecondary,
          borderRadius,
          padding: padded ? 16 : 0,
        },
        shadowStyles[elevation],
        style,
      ]}
    >
      {children}
    </View>
  );
};
