import React from "react";
import { View, Text } from "react-native";
import { BookingNavProps } from "../navigation/types";

export default function BookingScreen({ route }: BookingNavProps) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Booking: {route.params.spaceId}</Text>
    </View>
  );
}