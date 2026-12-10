import React, { useState } from "react";
import {
  View, Text, Switch, Pressable,
  StyleSheet, Alert
} from "react-native";

import { User, Booking } from "../types";

type Props = {
  user: User;
  favorites: string[];
  bookings: Booking[];
  onLogout: () => void;
};

export default function ProfileScreen({
  user, favorites, bookings, onLogout
}: Props) {
  const [reminders, setReminders] = useState(true);

  const initials = user.fullName
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const logout = () => {
    Alert.alert(
      "Log Out",
      "Are you sure you want to log out?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Log Out",
          style: "destructive",
          onPress: onLogout
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.initials}>{initials}</Text>
      </View>

      <Text style={styles.name}>{user.fullName}</Text>
      <Text style={styles.section}>{user.section}</Text>

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.number}>{bookings.length}</Text>
          <Text>Bookings</Text>
        </View>

        <View style={styles.stat}>
          <Text style={styles.number}>{favorites.length}</Text>
          <Text>Favorites</Text>
        </View>
      </View>

      <View style={styles.setting}>
        <Text>Booking reminders</Text>
        <Switch
          value={reminders}
          onValueChange={setReminders}
          trackColor={{
            false: "#CCC",
            true: "#28A66A"
          }}
        />
      </View>

      <Pressable style={styles.button} onPress={logout}>
        <Text style={styles.buttonText}>Log Out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
    padding: 25,
    alignItems: "center"
  },
  avatar: {
    width: 100,
    height: 100,
    backgroundColor: "#F4B323",
    borderRadius: 60,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 25
  },
  initials: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#FFF"
  },
  name: {
    fontWeight: "bold",
    color: "#1A1751",
    fontSize: 19,
    marginTop: 15
  },
  section: {
    color: "#888",
    marginTop: 5
  },
  stats: {
    flexDirection: "row",
    width: "100%",
    gap: 12,
    marginVertical: 30
  },
  stat: {
    flex: 1,
    backgroundColor: "#F0EFF8",
    padding: 18,
    alignItems: "center",
    borderRadius: 10
  },
  number: {
    fontWeight: "bold",
    fontSize: 22,
    color: "#1A1751"
  },
  setting: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#EEE",
    paddingVertical: 20
  },
  button: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#D94343",
    borderRadius: 9,
    padding: 14,
    marginTop: 35
  },
  buttonText: {
    color: "#D94343",
    textAlign: "center",
    fontWeight: "bold"
  }
});
