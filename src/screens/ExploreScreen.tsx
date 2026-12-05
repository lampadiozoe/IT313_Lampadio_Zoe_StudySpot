import React from "react";
import { View, Text } from "react-native";
import { ExploreNavProps } from "../navigation/types";

export default function ExploreScreen(_props: ExploreNavProps) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Explore (placeholder)</Text>
    </View>
  );
}