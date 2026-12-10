import React from "react";
import {
  View, Text, FlatList, Pressable,
  StyleSheet, Alert
} from "react-native";

import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList, Booking, StudySpace } from "../types";

type Props = {
    bookings: Booking[];
    spaces: StudySpace[];
    onCancel: (id: string) => void;
  };

export default function BookingsScreen({
  bookings, spaces, onCancel
}: Props) {
  const confirmCancel = (id: string) => {
    Alert.alert(
      "Cancel Booking",
      "Are you sure you want to cancel this booking?",
      [
        { text: "No", style: "cancel" },
        {
          text: "Yes, Cancel",
          style: "destructive",
          onPress: () => onCancel(id)
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={bookings}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>
            You have no bookings yet.
          </Text>
        }
        renderItem={({ item }) => {
          const space = spaces.find(
            (entry) => entry.id === item.spaceId
          );

          return (
            <Pressable
              style={styles.card}
              onLongPress={() => confirmCancel(item.id)}
            >
              <Text style={styles.name}>
                {space?.name ?? "Unknown space"}
              </Text>

              <Text style={styles.details}>
                {item.date} · {item.slot}
              </Text>

              <Text style={styles.details}>
                Group size: {item.groupSize}
              </Text>

              <Text style={styles.purpose}>
                Purpose: {item.purpose}
              </Text>

              <Text style={styles.confirmed}>
                Confirmed
              </Text>

              <Pressable
                style={styles.cancel}
                onPress={() => confirmCancel(item.id)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>
            </Pressable>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F8FC"
  },
  list: {
    padding: 15,
    flexGrow: 1
  },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E5E5EC"
  },
  name: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#1A1751"
  },
  details: {
    color: "#777",
    marginTop: 7,
    fontSize: 12
  },
  purpose: {
    marginTop: 7,
    color: "#555"
  },
  confirmed: {
    color: "#168653",
    backgroundColor: "#E0F5E9",
    alignSelf: "flex-start",
    padding: 6,
    borderRadius: 12,
    marginTop: 10,
    fontSize: 11
  },
  cancel: {
    borderWidth: 1,
    borderColor: "#D94343",
    padding: 9,
    borderRadius: 8,
    marginTop: 12
  },
  cancelText: {
    color: "#D94343",
    textAlign: "center",
    fontWeight: "bold"
  },
  empty: {
    textAlign: "center",
    marginTop: 50,
    color: "#777"
  }
});
