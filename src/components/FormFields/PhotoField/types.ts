import { ViewProps } from "react-native";
import { Control } from "react-hook-form";

export interface IPhotoFieldProps {
  name: string;
  label?: string;
  control: Control<any, any>;
  disabled?: boolean;
  types?: string[] | string;
  containerProps?: ViewProps;
  customOnChange?(value: any): void;
}
