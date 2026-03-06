import React, { createContext, useContext, useMemo, useState, ReactNode } from "react";

type ThemeMode = "light" | "dark";

interface ThemeColors {
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textMuted: string;
  border: string;
  primary: string;
  primarySoft: string;
  primaryText: string;
  danger: string;
  shadow: string;
}

interface ThemeContextType {
  mode: ThemeMode;
  colors: ThemeColors;
  toggleTheme: () => void;
}

const lightColors: ThemeColors = {
  background: "#F2F2F7",
  surface: "#FFFFFF",
  surfaceAlt: "#F5F5F7",
  text: "#111111",
  textMuted: "#6E6E73",
  border: "#D1D1D6",
  primary: "#FF2D55",
  primarySoft: "#FFE8EE",
  primaryText: "#FFFFFF",
  danger: "#FF453A",
  shadow: "#000000",
};

const darkColors: ThemeColors = {
  background: "#000000",
  surface: "#1C1C1E",
  surfaceAlt: "#2C2C2E",
  text: "#FFFFFF",
  textMuted: "#8E8E93",
  border: "#3A3A3C",
  primary: "#FF5E7F",
  primarySoft: "#3A1F28",
  primaryText: "#FFFFFF",
  danger: "#FF453A",
  shadow: "#000000",
};

const ThemeContext = createContext<ThemeContextType>({} as ThemeContextType);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [mode, setMode] = useState<ThemeMode>("light");

  const toggleTheme = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  const colors = useMemo(
    () => (mode === "light" ? lightColors : darkColors),
    [mode]
  );

  const value = useMemo(
    () => ({
      mode,
      colors,
      toggleTheme,
    }),
    [mode, colors]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => useContext(ThemeContext);
