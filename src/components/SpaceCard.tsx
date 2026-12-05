import React from "react";
import { View, Text, Pressable, StyleSheet, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { StudySpace } from "../types";
import { NAVY, getOccupancyPercent } from "../utils/occupancy";
import OccupancyBar from "./OccupancyBar";

type Props = {
  space: StudySpace;
  isFavorite: boolean;
  onPress: () => void;
  onToggleFavorite: () => void;
};

export default function SpaceCard({
  space,
  isFavorite,
  onPress,
  onToggleFavorite,
}: Props) {
  const percent = getOccupancyPercent(space);

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.header}>
        <Text style={styles.name} numberOfLines={1}>
          {space.name}
        </Text>
        <Pressable onPress={onToggleFavorite} hitSlop={10}>
          <Ionicons
            name={isFavorite ? "heart" : "heart-outline"}
            size={22}
            color={isFavorite ? "#D64545" : "#999999"}
          />
        </Pressable>
      </View>
      <Text style={styles.meta}>
        {space.floor} · {space.type} · {space.seats} seats
      </Text>
      <OccupancyBar percent={percent} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 12,
    marginHorizontal: 6,
    marginVertical: 6,
    ...Platform.select({
      ios: {
        shadowColor: "#000000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.12,
        shadowRadius: 4,
      },
      android: { elevation: 3 },
      default: { borderWidth: 1, borderColor: "#DDDDDD" },
    }),
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: { flex: 1, fontSize: 16, fontWeight: "bold", color: NAVY },
  meta: { fontSize: 12, color: "#666666", marginTop: 4 },
});