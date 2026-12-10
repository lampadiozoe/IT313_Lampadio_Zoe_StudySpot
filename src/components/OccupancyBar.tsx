import React from "react";
import { View, Text, StyleSheet } from "react-native";

type Props = {
  occupied: number;
  seats: number;
};

export default function OccupancyBar({ occupied, seats }: Props) {
  const percentage = seats > 0
    ? Math.round((occupied / seats) * 100)
    : 0;

  const color =
    percentage < 50 ? "#28A66A" :
    percentage <= 80 ? "#E5A000" : "#D94343";

  const label =
    percentage < 50 ? "Quiet" :
    percentage <= 80 ? "Busy" : "Almost full";

  return (
    <View>
      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            {
              width: `${percentage}%`,
              backgroundColor: color
            }
          ]}
        />
      </View>
      <Text style={styles.label}>
        {percentage}% · {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 9,
    backgroundColor: "#E5E5EC",
    borderRadius: 10,
    overflow: "hidden"
  },
  fill: {
    height: "100%",
    borderRadius: 10
  },
  label: {
    fontSize: 12,
    marginTop: 5,
    color: "#555"
  }
});
