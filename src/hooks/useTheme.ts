import { useContext } from "react";
import themeHandler from "../global/theme/themeHandler";
import { ThemeContext } from "../contexts/ThemeContext";

export type ColorScale = {
  0?: string;
  50?: string;
  100?: string;
  200?: string;
  300?: string;
  400?: string;
  500?: string;
  600?: string;
  700?: string;
  800?: string;
  900?: string;
};

export interface Theme {
  colors: {
    primary: ColorScale;
    secondary: ColorScale;
    success: ColorScale;
    warning: ColorScale;
    info: ColorScale;
    error: ColorScale;
    text: ColorScale;
    [key: string]: ColorScale;
  };
  typography: any;
  shape: any;
  shadows: any;
}

const useTheme = (): Theme => {
  const { mode } = useContext(ThemeContext);
  const theme = themeHandler(mode);
  return theme as Theme;
};

export default useTheme;
