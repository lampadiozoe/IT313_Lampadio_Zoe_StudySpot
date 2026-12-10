import React, { useLayoutEffect } from "react";
import {
  View, Text, Pressable, ScrollView,
  StyleSheet
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList, StudySpace } from "../types";
import OccupancyBar from "../components/OccupancyBar";

type Props =
  NativeStackScreenProps<RootStackParamList, "SpaceDetails"> & {
    spaces: StudySpace[];
    favorites: string[];
    onFavorite: (id: string) => void;
  };

export default function SpaceDetailsScreen({
  navigation, route, spaces, favorites, onFavorite
}: Props) {
  const space = spaces.find(
    (item) => item.id === route.params.spaceId
  );

  useLayoutEffect(() => {
    if (space) {
      navigation.setOptions({
        headerRight: () => (
          <Pressable onPress={() => onFavorite(space.id)}>
            <Text style={{ fontSize: 23, color: "#D94367" }}>
              {favorites.includes(space.id) ? "♥" : "♡"}
            </Text>
          </Pressable>
        )
      });
    }
  }, [navigation, space, favorites, onFavorite]);

  if (!space) {
    return (
      <View style={styles.container}>
        <Text>Space not found.</Text>
      </View>
    );
  }

  const availableSlots = space.slots.filter(
    (slot) => !space.bookedSlots.includes(slot)
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.image}>
        <Text style={{ fontSize: 35 }}>▧</Text>
        <Text>Study Space Image</Text>
      </View>

      <Text style={styles.title}>{space.name}</Text>
      <Text style={styles.sub}>
        {space.building} · {space.floor}
      </Text>

      <View style={styles.chips}>
        {space.amenities.map((item) => (
          <Text key={item} style={styles.chip}>{item}</Text>
        ))}
      </View>

      <Text style={styles.heading}>Live occupancy</Text>
      <OccupancyBar
        occupied={space.occupied}
        seats={space.seats}
      />

      <Text style={styles.heading}>Available slots today</Text>

      <View style={styles.chips}>
        {availableSlots.map((slot) => (
          <Text key={slot} style={styles.slot}>
            {slot}
          </Text>
        ))}
      </View>

      <Text style={styles.heading}>About this space</Text>
      <Text style={styles.description}>
        {space.description}
      </Text>

      <Pressable
        style={styles.button}
        onPress={() =>
          navigation.navigate("Booking", {
            spaceId: space.id
          })
        }
      >
        <Text style={styles.buttonText}>Book This Space</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#FFF",
    padding: 18
  },
  image: {
    height: 145,
    backgroundColor: "#EEEEF5",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
    borderRadius: 12
  },
  title: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#1A1751"
  },
  sub: {
    color: "#777",
    marginTop: 5
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginVertical: 12,
    gap: 8
  },
  chip: {
    backgroundColor: "#EEEEF5",
    padding: 9,
    borderRadius: 20
  },
  slot: {
    borderWidth: 1,
    borderColor: "#1A1751",
    padding: 10,
    borderRadius: 20
  },
  heading: {
    fontWeight: "bold",
    color: "#1A1751",
    marginTop: 18
  },
  description: {
    color: "#555",
    lineHeight: 22,
    marginTop: 8
  },
  button: {
    backgroundColor: "#1A1751",
    padding: 15,
    borderRadius: 10,
    marginTop: 30
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold"
  }
});
