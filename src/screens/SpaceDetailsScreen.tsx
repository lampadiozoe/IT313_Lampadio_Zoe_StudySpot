import React from "react";
import { View, Text } from "react-native";
import { SpaceDetailsNavProps } from "../navigation/types";

export default function SpaceDetailsScreen({ route }: SpaceDetailsNavProps) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Space Details: {route.params.spaceId}</Text>
    </View>
  );
}