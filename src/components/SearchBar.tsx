import React from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { styles } from "./SearchBar.styles";

interface SearchBarProps {
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
}

const SearchBar = ({
  value,
  onChangeText,
  placeholder = "Search jobs by title",
}: SearchBarProps) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <Text style={[styles.icon, { color: colors.textMuted }]}>{"\u2315"}</Text>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        value={value}
        onChangeText={onChangeText}
        returnKeyType="search"
        autoCorrect={false}
        style={[styles.input, { color: colors.text }]}
      />
      {value ? (
        <Pressable
          onPress={() => onChangeText("")}
          style={[styles.clearButton, { backgroundColor: colors.surfaceAlt }]}
          hitSlop={8}
        >
          <Text style={[styles.clearButtonText, { color: colors.textMuted }]}>{"\u2715"}</Text>
        </Pressable>
      ) : null}
    </View>
  );
};

export default SearchBar;
