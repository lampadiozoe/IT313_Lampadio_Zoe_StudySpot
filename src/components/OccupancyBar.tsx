import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { getOccupancyColor, getOccupancyLabel } from "../utils/occupancy";

type Props = {
  percent: number;
  showLabel?: boolean;
};

export default function OccupancyBar({ percent, showLabel = true }: Props) {
  const color = getOccupancyColor(percent);

  return (
    <View style={styles.row}>
      <View style={styles.track}>
        <View
          style={[styles.fill, { width: `${percent}%`, backgroundColor: color }]}
        />
      </View>
      {showLabel && (
        <Text style={[styles.label, { color }]}>
          {percent}% · {getOccupancyLabel(percent)}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", marginTop: 8 },
  track: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#E6E6EE",
    overflow: "hidden",
  },
  fill: { height: 8, borderRadius: 4 },
  label: { fontSize: 12, fontWeight: "600", marginLeft: 8 },
});