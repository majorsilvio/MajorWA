import { ReactNode } from "react";

export interface LabelProps {
  children?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  error?: string | boolean;
}
