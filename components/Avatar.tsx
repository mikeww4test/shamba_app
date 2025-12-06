import React from 'react';
import { View, Text, Image, ViewStyle } from 'react-native';
import { colors } from '@/lib/theme';
import { useThemeStore } from '@/store/themeStore';

interface AvatarProps {
  uri?: string;
  initials?: string;
  size?: 'sm' | 'md' | 'lg';
  style?: ViewStyle;
}

export const Avatar: React.FC<AvatarProps> = ({
  uri,
  initials = 'U',
  size = 'md',
  style,
}) => {
  const isDark = useThemeStore((state) => state.isDark());
  const theme = isDark ? colors.dark : colors.light;

  const sizes: any = {
    sm: { width: 32, height: 32, fontSize: 12 },
    md: { width: 48, height: 48, fontSize: 16 },
    lg: { width: 64, height: 64, fontSize: 20 },
  };

  const size_style = sizes[size];

  return (
    <View
      style={[
        {
          width: size_style.width,
          height: size_style.height,
          borderRadius: size_style.width / 2,
          backgroundColor: theme.primary,
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden',
        },
        style,
      ]}
    >
      {uri ? (
        <Image
          source={{ uri }}
          style={{ width: '100%', height: '100%' }}
        />
      ) : (
        <Text
          style={{
            fontSize: size_style.fontSize,
            fontWeight: '700',
            color: '#FFFFFF',
          }}
        >
          {initials}
        </Text>
      )}
    </View>
  );
};
