import { Control } from "react-hook-form";
import { ViewProps } from "react-native";

export interface CheckboxOption {
  disabled?: boolean;
  [key: string]: any;
}

export interface CheckboxFieldProps {
  name?: string;
  value?: any[];
  label?: string;
  control?: Control<any>;
  direction?: "row" | "column" | "row-reverse" | "column-reverse";
  options?: CheckboxOption[];
  optionLabelKey?: string;
  optionValueKey?: string;
  optionCompareKey?: string;
  optionKeyExtractor?: string;
  required?: boolean;
  disabled?: boolean;
  containerProps?: ViewProps & { style?: any };
  onChange?: (item: CheckboxOption) => void;
  customOnChange?: (value: any[]) => void;
}
