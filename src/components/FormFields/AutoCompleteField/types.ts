import { Control } from "react-hook-form";
import { ViewProps, TextInputProps, FlatListProps } from "react-native";

export interface AutoCompleteOption {
  [key: string]: any;
}

export interface AutoCompleteFieldProps {
  value?: string | null;
  name?: string;
  label?: string;
  control?: Control<any>;
  multiple?: boolean;
  options?: AutoCompleteOption[];
  optionKeyExtractor?: string;
  optionLabelKey?: string;
  optionValueKey?: string;
  optionCompareKey?: string;
  emptyMessage?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  inputProps?: TextInputProps & { style?: any };
  containerProps?: ViewProps & { style?: any };
  listProps?: Partial<FlatListProps<any>> & { style?: any };
  loading?: boolean;
  onChange?: (item: any) => void;
  customOnChange?: (value: any) => void;
  onChangeText?: (text: string) => void;
  onFocus?: (e: any) => void;
  onBlur?: (e: any) => void;
}
