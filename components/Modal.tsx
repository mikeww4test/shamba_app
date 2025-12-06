import React from 'react';
import {
  View,
  Modal as RNModal,
  ModalProps,
  Pressable,
  Animated,
  Dimensions,
} from 'react-native';
import { colors } from '@/lib/theme';
import { useThemeStore } from '@/store/themeStore';

interface CustomModalProps extends Omit<ModalProps, 'children'> {
  children: React.ReactNode;
  visible: boolean;
  onClose: () => void;
  title?: string;
}

export const Modal: React.FC<CustomModalProps> = ({
  children,
  visible,
  onClose,
  title,
  ...props
}) => {
  const isDark = useThemeStore((state) => state.isDark());
  const theme = isDark ? colors.dark : colors.light;

  return (
    <RNModal
      transparent
      visible={visible}
      animationType="fade"
      {...props}
    >
      <Pressable
        onPress={onClose}
        style={{
          flex: 1,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Pressable
          style={{
            backgroundColor: theme.bg,
            borderRadius: 16,
            padding: 24,
            width: '90%',
            maxWidth: 500,
          }}
        >
          {title && (
            <View style={{ marginBottom: 16 }}>
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: '700',
                  color: theme.text,
                }}
              >
                {title}
              </Text>
            </View>
          )}
          {children}
        </Pressable>
      </Pressable>
    </RNModal>
  );
};

import { Text } from 'react-native';
