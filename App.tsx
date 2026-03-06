import 'react-native-get-random-values';
import React, { useMemo } from "react";
import {
  DarkTheme as NavigationDarkTheme,
  DefaultTheme as NavigationDefaultTheme,
  NavigationContainer,
} from "@react-navigation/native";
import { JobProvider } from "./src/context/JobContext";
import { ThemeProvider, useTheme } from "./src/context/ThemeContext";
import AppNavigator from "./src/navigation/AppNavigator";

const RootNavigation = () => {
  const { colors, mode } = useTheme();

  const navigationTheme = useMemo(() => {
    const baseTheme =
      mode === "dark" ? NavigationDarkTheme : NavigationDefaultTheme;
    return {
      ...baseTheme,
      colors: {
        ...baseTheme.colors,
        background: colors.background,
        card: colors.surface,
        text: colors.text,
        border: colors.border,
        primary: colors.primary,
      },
    };
  }, [colors, mode]);

  return (
    <NavigationContainer theme={navigationTheme}>
      <AppNavigator />
    </NavigationContainer>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <JobProvider>
        <RootNavigation />
      </JobProvider>
    </ThemeProvider>
  );
}
