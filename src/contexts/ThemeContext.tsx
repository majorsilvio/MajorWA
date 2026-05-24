import React, { createContext, useState, ReactNode } from "react";

interface ThemeContextType {
  mode: string;
  toggleTheme: () => void;
}

const initialValues: ThemeContextType = {
  mode: "light",
  toggleTheme: () => {},
};

const ThemeContext = createContext<ThemeContextType>(initialValues);

interface ThemeProviderProps {
  children: ReactNode;
}

function ThemeProvider({ children }: ThemeProviderProps) {
  const [mode, setMode] = useState<string>("light");

  const toggleTheme = () => {
    setMode((currentMode) => (currentMode === "light" ? "dark" : "light"));
  };

  return <ThemeContext.Provider value={{ mode, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export { ThemeContext, ThemeProvider };
