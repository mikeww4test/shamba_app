import React, { useEffect, useState } from 'react';
import { View, Text, Animated } from 'react-native';
import { CheckCircle, AlertCircle, XCircle, Info } from 'lucide-react-native';
import { colors } from '@/lib/theme';
import { useThemeStore } from '@/store/themeStore';

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
  visible: boolean;
  onDismiss: () => void;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  type = 'info',
  duration = 3000,
  visible,
  onDismiss,
}) => {
  const isDark = useThemeStore((state) => state.isDark());
  const theme = isDark ? colors.dark : colors.light;

  const [opacity] = useState(new Animated.Value(0));

  useEffect(() => {
    if (visible) {
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.delay(duration),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start(() => onDismiss());
    }
  }, [visible]);

  if (!visible) return null;

  const typeStyles: any = {
    success: {
      bg: theme.success,
      icon: CheckCircle,
    },
    error: {
      bg: theme.error,
      icon: XCircle,
    },
    warning: {
      bg: theme.warning,
      icon: AlertCircle,
    },
    info: {
      bg: theme.info,
      icon: Info,
    },
  };

  const typeStyle = typeStyles[type];
  const IconComponent = typeStyle.icon;

  return (
    <Animated.View
      style={{
        position: 'absolute',
        bottom: 20,
        left: 16,
        right: 16,
        opacity,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: typeStyle.bg,
          paddingVertical: 12,
          paddingHorizontal: 16,
          borderRadius: 8,
        }}
      >
        <IconComponent size={20} color="#FFFFFF" style={{ marginRight: 12 }} />
        <Text
          style={{
            flex: 1,
            color: '#FFFFFF',
            fontSize: 14,
            fontWeight: '500',
          }}
        >
          {message}
        </Text>
      </View>
    </Animated.View>
  );
};
