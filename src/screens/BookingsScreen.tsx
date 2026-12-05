import React from "react";
import { View, Text, Pressable, FlatList, Alert, StyleSheet } from "react-native";
import { BookingsNavProps } from "../navigation/types";
import { Booking } from "../types";
import { spaces } from "../data/spaces";
import { NAVY } from "../utils/occupancy";

type Props = BookingsNavProps & {
  bookings: Booking[];
  onCancelBooking: (bookingId: string) => void;
};

export default function BookingsScreen({ bookings, onCancelBooking }: Props) {
  const confirmCancel = (booking: Booking, spaceName: string) => {
    Alert.alert(
      "Cancel booking?",
      `${spaceName} · ${booking.slot}`,
      [
        { text: "Keep", style: "cancel" },
        {
          text: "Cancel booking",
          style: "destructive",
          onPress: () => onCancelBooking(booking.id),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={bookings}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const space = spaces.find((s) => s.id === item.spaceId);
          const spaceName = space ? space.name : "Unknown space";
          return (
            <Pressable
              style={styles.card}
              onLongPress={() => confirmCancel(item, spaceName)}
            >
              <Text style={styles.name}>{spaceName}</Text>
              <Text style={styles.meta}>
                {item.date} · {item.slot} · {item.groupSize} people
              </Text>
              <View style={styles.footerRow}>
                <View style={styles.chip}>
                  <Text style={styles.chipText}>Confirmed</Text>
                </View>
                <Pressable
                  style={styles.cancelBtn}
                  onPress={() => confirmCancel(item, spaceName)}
                >
                  <Text style={styles.cancelText}>Cancel</Text>
                </Pressable>
              </View>
            </Pressable>
          );
        }}
        ListEmptyComponent={
          <Text style={styles.empty}>You have no bookings yet.</Text>
        }
        ListFooterComponent={
          bookings.length > 0 ? (
            <Text style={styles.hint}>Long-press a booking to cancel it.</Text>
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F2F2F7" },
  list: { padding: 12 },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
  },
  name: { fontSize: 16, fontWeight: "bold", color: NAVY },
  meta: { fontSize: 13, color: "#666666", marginTop: 4 },
  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  chip: {
    backgroundColor: "#DFF3E7",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  chipText: { fontSize: 12, color: "#2E9B5B", fontWeight: "600" },
  cancelBtn: {
    borderWidth: 1,
    borderColor: "#D64545",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  cancelText: { color: "#D64545", fontWeight: "600" },
  empty: { textAlign: "center", color: "#666666", marginTop: 40, fontSize: 15 },
  hint: { textAlign: "center", color: "#888888", fontSize: 12, marginTop: 8 },
});