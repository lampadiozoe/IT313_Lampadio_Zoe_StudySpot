import React, { useLayoutEffect } from "react";
import { View, Text, Pressable, ScrollView, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SpaceDetailsNavProps } from "../navigation/types";
import { spaces } from "../data/spaces";
import { NAVY, getOccupancyPercent } from "../utils/occupancy";
import OccupancyBar from "../components/OccupancyBar";

type Props = SpaceDetailsNavProps & {
  favorites: string[];
  onToggleFavorite: (spaceId: string) => void;
};

export default function SpaceDetailsScreen({
  route,
  navigation,
  favorites,
  onToggleFavorite,
}: Props) {
  const { spaceId } = route.params;
  const space = spaces.find((s) => s.id === spaceId);
  const isFavorite = favorites.includes(spaceId);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable onPress={() => onToggleFavorite(spaceId)} hitSlop={10}>
          <Ionicons
            name={isFavorite ? "heart" : "heart-outline"}
            size={24}
            color={isFavorite ? "#FF8FA3" : "#FFFFFF"}
          />
        </Pressable>
      ),
    });
  }, [navigation, isFavorite, spaceId, onToggleFavorite]);

  if (!space) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFound}>Space not found.</Text>
      </View>
    );
  }

  const percent = getOccupancyPercent(space);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.imagePlaceholder}>
          <Ionicons name="image-outline" size={48} color="#9A9AB0" />
        </View>

        <Text style={styles.name}>{space.name}</Text>
        <Text style={styles.meta}>
          {space.building} · {space.floor} · {space.seats} seats
        </Text>

        <View style={styles.chipRow}>
          {space.amenities.map((amenity) => (
            <View key={amenity} style={styles.amenityChip}>
              <Text style={styles.amenityText}>{amenity}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.heading}>Live occupancy</Text>
        <OccupancyBar percent={percent} />
        <Text style={styles.small}>
          {space.occupied} of {space.seats} seats taken · {percent}%
        </Text>

        <Text style={styles.heading}>Available slots today</Text>
        <View style={styles.chipRow}>
          {space.slots.map((slot) => {
            const booked = space.bookedSlots.includes(slot);
            return (
              <View
                key={slot}
                style={[styles.slotChip, booked && styles.slotBooked]}
              >
                <Text style={[styles.slotText, booked && styles.slotTextBooked]}>
                  {slot}
                </Text>
              </View>
            );
          })}
        </View>

        <Text style={styles.description}>{space.description}</Text>
      </ScrollView>

      <Pressable
        style={styles.button}
        onPress={() => navigation.navigate("Booking", { spaceId: space.id })}
      >
        <Text style={styles.buttonText}>Book This Space</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  content: { padding: 16, paddingBottom: 90 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  notFound: { fontSize: 16, color: "#666666" },
  imagePlaceholder: {
    height: 140,
    borderRadius: 10,
    backgroundColor: "#ECECF3",
    justifyContent: "center",
    alignItems: "center",
  },
  name: { fontSize: 22, fontWeight: "bold", color: NAVY, marginTop: 14 },
  meta: { fontSize: 13, color: "#666666", marginTop: 4 },
  chipRow: { flexDirection: "row", flexWrap: "wrap", marginTop: 10 },
  amenityChip: {
    borderWidth: 1,
    borderColor: NAVY,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginRight: 8,
    marginBottom: 6,
  },
  amenityText: { fontSize: 12, color: NAVY },
  heading: { fontSize: 14, fontWeight: "bold", color: NAVY, marginTop: 18 },
  small: { fontSize: 12, color: "#666666", marginTop: 4 },
  slotChip: {
    borderWidth: 1,
    borderColor: NAVY,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  slotBooked: { backgroundColor: "#E6E6EE", borderColor: "#CCCCCC" },
  slotText: { fontSize: 13, color: NAVY },
  slotTextBooked: { color: "#999999" },
  description: { fontSize: 14, color: "#444444", marginTop: 14, lineHeight: 20 },
  button: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 16,
    backgroundColor: NAVY,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonText: { color: "#FFFFFF", fontWeight: "bold", fontSize: 16 },
});