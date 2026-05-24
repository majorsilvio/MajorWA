import { Control } from "react-hook-form";
import { ViewProps } from "react-native";

export interface RadioOption {
  disabled?: boolean;
  [key: string]: any;
}

export interface RadioFieldProps {
  name?: string;
  value?: any;
  label?: string;
  control?: Control<any>;
  direction?: "row" | "column" | "row-reverse" | "column-reverse";
  options?: RadioOption[];
  optionLabelKey?: string;
  optionValueKey?: string;
  optionCompareKey?: string;
  optionKeyExtractor?: string;
  required?: boolean;
  disabled?: boolean;
  containerProps?: ViewProps & { style?: any };
  onChange?: (item: RadioOption) => void;
  customOnChange?: (value: any) => void;
}
