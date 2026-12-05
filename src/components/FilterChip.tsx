import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";
import { NAVY } from "../utils/occupancy";

type Props = {
  label: string;
  active: boolean;
  onPress: () => void;
};

export default function FilterChip({ label, active, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, active && styles.chipActive]}
    >
      <Text style={[styles.text, active && styles.textActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: NAVY,
    backgroundColor: "#FFFFFF",
    marginRight: 8,
  },
  chipActive: { backgroundColor: NAVY },
  text: { fontSize: 13, color: NAVY },
  textActive: { color: "#FFFFFF", fontWeight: "600" },
});