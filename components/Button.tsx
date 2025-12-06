import React from 'react';
import { Pressable, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '@/lib/theme';
import { useThemeStore } from '@/store/themeStore';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  style?: ViewStyle;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  style,
  fullWidth = false,
}) => {
  const isDark = useThemeStore((state) => state.isDark());
  const theme = isDark ? colors.dark : colors.light;

  const baseStyles: any = {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    flexDirection: 'row',
  };

  const sizeStyles: any = {
    sm: { paddingHorizontal: 12, paddingVertical: 8 },
    md: { paddingHorizontal: 16, paddingVertical: 12 },
    lg: { paddingHorizontal: 24, paddingVertical: 16 },
  };

  const variantStyles: any = {
    primary: {
      backgroundColor: disabled ? theme.textTertiary : theme.primary,
    },
    secondary: {
      backgroundColor: disabled ? theme.textTertiary : theme.primaryLight,
    },
    outline: {
      backgroundColor: 'transparent',
      borderWidth: 2,
      borderColor: theme.primary,
    },
    ghost: {
      backgroundColor: 'transparent',
    },
  };

  const fontSizes: any = {
    sm: { fontSize: 14 },
    md: { fontSize: 16 },
    lg: { fontSize: 18 },
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        baseStyles,
        sizeStyles[size],
        variantStyles[variant],
        pressed && { opacity: 0.7 },
        fullWidth && { flex: 1 },
        style,
      ]}
    >
      <Text
        style={[
          fontSizes[size],
          {
            fontWeight: '600',
            color:
              variant === 'outline' || variant === 'ghost' ? theme.primary : '#FFFFFF',
          },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
};
