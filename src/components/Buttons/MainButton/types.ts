import { TouchableOpacityProps, StyleProp, ViewStyle, TextStyle } from "react-native";
import { ReactNode } from "react";

export interface MainButtonProps extends TouchableOpacityProps {
  children?: ReactNode;
  loading?: boolean;
  loadingText?: string;
  disabled?: boolean;
  onPress?: () => void;
  colorScheme?: string;
  leftIcon?: { name?: string; icon?: any; color?: string; size?: number };
  rightIcon?: { name?: string; icon?: any; color?: string; size?: number };
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  variant?: "solid" | "outlined" | "ghost" | string;
}
