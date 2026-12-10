
import React from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Platform,
  Image
} from "react-native";
import { StudySpace } from "../types";
import OccupancyBar from "./OccupancyBar";

type Props = {
  space: StudySpace;
  favorite: boolean;
  onPress: () => void;
  onFavorite: () => void;
};

const spaceImages: Record<string, string> = {
  s1: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800",
  s2: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800",
  s3: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800",
  s4: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800"
};

export default function SpaceCard({
  space, favorite, onPress, onFavorite
}: Props) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image
        source={{ uri: spaceImages[space.id] }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name}>{space.name}</Text>

          <Pressable onPress={onFavorite}>
            <Text style={styles.heart}>
              {favorite ? "♥" : "♡"}
            </Text>
          </Pressable>
        </View>

        <Text style={styles.details}>
          {space.floor} · {space.type} · {space.seats} seats
        </Text>

        <OccupancyBar
          occupied={space.occupied}
          seats={space.seats}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E5E5EC",
    overflow: "hidden",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 }
      },
      android: { elevation: 2 },
      default: {}
    })
  },
  image: {
    width: "100%",
    height: 150,
    backgroundColor: "#EEEEF5"
  },
  content: {
    padding: 15
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  name: {
    fontWeight: "bold",
    color: "#1A1751",
    flex: 1,
    marginRight: 8
  },
  heart: {
    fontSize: 23,
    color: "#D94367"
  },
  details: {
    color: "#777",
    fontSize: 12,
    marginVertical: 8
  }
});
