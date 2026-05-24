import { Control } from "react-hook-form";
import {
  ColorValue,
  ViewProps,
  TextInputProps,
} from "react-native";

export interface IInputIcon {
  name?: string;
  icon?: any;
  color?: string;
  onPress?(): void;
}

export interface TextFieldProps {
  name?: string;
  value?: string | number | null;
  control?: Control<any, any>;
  label?: string;
  textArea?: boolean;
  numberOfLines?: number;
  mask?: string;
  password?: boolean;
  errorMessage?: string;
  showErrorMessage?: boolean;
  selectionColor?: ColorValue;
  leftIcon?: IInputIcon;
  rightIcon?: IInputIcon;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  customOnChange?(value: string): void;
  containerProps?: ViewProps & { style?: any };
  inputProps?: TextInputProps & { style?: any };
  onChangeText?(value: string): void;
  onBlur?(event: any): void;
  onEndEditing?(e: any): void;
  onFocus?(event: any): void;
}
