import { ViewProps, TextInputProps } from "react-native";
import { Control } from "react-hook-form";

export interface IDateFieldProps {
  name: string;
  control: Control<any, any>;
  label?: string;
  placeholder?: string;
  mode?: "date" | "time";
  dateFormat?: string;
  maximumDate?: Date;
  minimumDate?: Date;
  required?: boolean;
  disabled?: boolean;
  customOnChange?(value?: Date): void;
  inputProps?: TextInputProps;
  containerProps?: ViewProps;
}

export interface IDateIcons {
  date: string;
  time: string;
}
