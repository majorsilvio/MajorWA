import { TouchableOpacityProps, StyleProp, ViewStyle } from "react-native";

export interface MenuButtonProps extends TouchableOpacityProps {
  text: string;
  icon?: any;
  iconName?: string;
  onPress?: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}
