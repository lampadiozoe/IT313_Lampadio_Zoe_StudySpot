import React, { useState } from "react";
import { View, Text, Pressable, Switch, StyleSheet } from "react-native";
import { ProfileNavProps } from "../navigation/types";
import { Booking, User } from "../types";
import { NAVY } from "../utils/occupancy";

type Props = ProfileNavProps & {
  user: User;
  favorites: string[];
  bookings: Booking[];
  onLogout: () => void;
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter((p) => p.length > 0);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (
    parts[0].charAt(0) + parts[parts.length - 1].charAt(0)
  ).toUpperCase();
}

export default function ProfileScreen({
  user,
  favorites,
  bookings,
  onLogout,
}: Props) {
  const [reminders, setReminders] = useState(true);

  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{getInitials(user.name)}</Text>
      </View>
      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.section}>
        {user.section !== "" ? user.section : "No section"}
      </Text>

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statNumber}>{bookings.length}</Text>
          <Text style={styles.statLabel}>Bookings</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statNumber}>{favorites.length}</Text>
          <Text style={styles.statLabel}>Favorites</Text>
        </View>
      </View>

      <View style={styles.settingRow}>
        <Text style={styles.settingText}>Booking reminders</Text>
        <Switch
          value={reminders}
          onValueChange={setReminders}
          trackColor={{ false: "#CCCCCC", true: "#2E9B5B" }}
        />
      </View>

      <Pressable style={styles.logout} onPress={onLogout}>
        <Text style={styles.logoutText}>Log Out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    padding: 24,
  },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: "#F5B800",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 16,
  },
  avatarText: { fontSize: 30, fontWeight: "bold", color: NAVY },
  name: { fontSize: 20, fontWeight: "bold", color: NAVY, marginTop: 12 },
  section: { fontSize: 13, color: "#666666", marginTop: 2 },
  statsRow: { flexDirection: "row", marginTop: 20, width: "100%" },
  stat: {
    flex: 1,
    backgroundColor: "#ECECF3",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
    marginHorizontal: 6,
  },
  statNumber: { fontSize: 20, fontWeight: "bold", color: NAVY },
  statLabel: { fontSize: 12, color: "#666666" },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    paddingVertical: 16,
    marginTop: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#E6E6EE",
  },
  settingText: { fontSize: 15, color: "#333333" },
  logout: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#D64545",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 32,
  },
  logoutText: { color: "#D64545", fontWeight: "bold", fontSize: 16 },
});