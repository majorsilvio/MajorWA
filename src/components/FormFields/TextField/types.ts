import { TextInputProps, ViewProps } from "react-native-windows";

export interface TextFieldProps {
  name?: string;
  value?: string;
  control?: any;
  label?: string;
  textArea?: boolean;
  numberOfLines?: number;
  mask?: string;
  password?: boolean;
  errorMessage?: string;
  showErrorMessage?: boolean;
  selectionColor?: string;
  leftIcon?: { name?: string; icon?: any; color?: string; onPress?: () => void };
  rightIcon?: { name?: string; icon?: any; color?: string; onPress?: () => void };
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  customOnChange?: (value: string) => void;
  containerProps?: ViewProps & { style?: any };
  inputProps?: TextInputProps & { style?: any };
  onChangeText?: (text: string) => void;
  onBlur?: (e: any) => void;
  onEndEditing?: (e: any) => void;
  onFocus?: (e: any) => void;
}
