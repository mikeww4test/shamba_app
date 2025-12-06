import React from "react";
import { View, ViewStyle } from "react-native";
import { colors } from "@/lib/theme";
import { useThemeStore } from "@/store/themeStore";

interface ProgressBarProps {
  progress: number;
  height?: number;
  style?: ViewStyle;
  showLabel?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  height = 8,
  style,
  showLabel,
}) => {
  const isDark = useThemeStore((state) => state.isDark());
  const theme = isDark ? colors.dark : colors.light;

  const clampedProgress = Math.min(Math.max(progress, 0), 100);

  return (
    <View style={style}>
      <View
        style={{
          width: "100%",
          height,
          backgroundColor: theme.border,
          borderRadius: height / 2,
          overflow: "hidden",
        }}
      >
        <View
          style={{
            width: `${clampedProgress}%`,
            height: "100%",
            backgroundColor: theme.success,
            borderRadius: height / 2,
          }}
        />
      </View>
      {showLabel && (
        <Text
          className="text-center"
          style={{ marginTop: 4, color: theme.textSecondary, fontSize: 12 }}
        >
          {Math.round(clampedProgress)}%
        </Text>
      )}
    </View>
  );
};

import { Text } from "react-native";
