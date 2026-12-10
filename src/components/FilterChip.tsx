import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";

type Props = {
  label: string;
  active: boolean;
  onPress: () => void;
};

export default function FilterChip({
  label,
  active,
  onPress
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, active && styles.active]}
    >
      <Text style={[styles.text, active && styles.activeText]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#DADAE5",
    marginRight: 8
  },
  active: {
    backgroundColor: "#1A1751",
    borderColor: "#1A1751"
  },
  text: {
    color: "#333",
    fontSize: 12
  },
  activeText: {
    color: "#FFF"
  }
});
