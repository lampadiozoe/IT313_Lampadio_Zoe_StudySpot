import React from "react";
import { View, Text } from "react-native";
import { BookingsNavProps } from "../navigation/types";

export default function BookingsScreen(_props: BookingsNavProps) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Bookings (placeholder)</Text>
    </View>
  );
}