import React from 'react';
import { ActivityIndicator, View, ViewStyle } from 'react-native';
import { colors } from '@/lib/theme';
import { useThemeStore } from '@/store/themeStore';

interface LoaderProps {
  size?: 'small' | 'large';
  color?: string;
  style?: ViewStyle;
}

export const Loader: React.FC<LoaderProps> = ({ size = 'large', color, style }) => {
  const isDark = useThemeStore((state) => state.isDark());
  const theme = isDark ? colors.dark : colors.light;

  return (
    <View style={[{ justifyContent: 'center', alignItems: 'center' }, style]}>
      <ActivityIndicator size={size} color={color || theme.primary} />
    </View>
  );
};
