import React, { useState } from 'react';
import { TextInput as RNTextInput, View, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '@/lib/theme';
import { useThemeStore } from '@/store/themeStore';

interface TextInputProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
  multiline?: boolean;
  numberOfLines?: number;
  style?: ViewStyle;
  icon?: React.ReactNode;
}

export const TextInput: React.FC<TextInputProps> = ({
  label,
  placeholder,
  value,
  onChangeText,
  error,
  multiline = false,
  numberOfLines,
  style,
  icon,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const isDark = useThemeStore((state) => state.isDark());
  const theme = isDark ? colors.dark : colors.light;

  return (
    <View style={style}>
      {label && <Text style={{ color: theme.text, marginBottom: 8, fontWeight: '600' }}>{label}</Text>}
      <View
        style={{
          flexDirection: 'row',
          alignItems: multiline ? 'flex-start' : 'center',
          borderWidth: 1,
          borderColor: error ? theme.error : isFocused ? theme.primary : theme.border,
          borderRadius: 8,
          paddingHorizontal: 12,
          paddingVertical: multiline ? 12 : 0,
          backgroundColor: theme.bgSecondary,
        }}
      >
        {icon && <View style={{ marginRight: 8 }}>{icon}</View>}
        <RNTextInput
          style={{
            flex: 1,
            paddingVertical: 12,
            fontSize: 16,
            color: theme.text,
          }}
          placeholder={placeholder}
          placeholderTextColor={theme.textTertiary}
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          multiline={multiline}
          numberOfLines={numberOfLines}
        />
      </View>
      {error && <Text style={{ color: theme.error, marginTop: 4, fontSize: 12 }}>{error}</Text>}
    </View>
  );
};
