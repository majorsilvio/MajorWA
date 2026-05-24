import { Control } from "react-hook-form";
import { ViewProps, TextInputProps } from "react-native";

export interface PaginatedAutoCompleteFieldProps {
  name?: string;
  control?: Control<any>;
  multiple?: boolean;
  optionKeyExtractor?: string;
  optionLabelKey?: string;
  optionValueKey?: string;
  optionCompareKey?: string;
  emptyMessage?: string;
  label?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  service: (params: { page: number; limit: number; [key: string]: any }) => Promise<any>;
  refetchService?: any[];
  limit?: number;
  filterKey?: string;
  queryKey?: string | any[];
  inputProps?: TextInputProps & { style?: any };
  containerProps?: ViewProps & { style?: any };
  customOnChange?: (value: any) => void;
  onChange?: (item: any) => void;
  onChangeText?: (text: string) => void;
  onFocus?: (e: any) => void;
  onBlur?: (e: any) => void;
}
