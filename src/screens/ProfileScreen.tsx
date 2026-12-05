import React from "react";
import { View, Text, Pressable } from "react-native";
import { ProfileNavProps } from "../navigation/types";

type Props = ProfileNavProps & { onLogout: () => void };

export default function ProfileScreen({ onLogout }: Props) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Profile (placeholder)</Text>
      <Pressable onPress={onLogout}>
        <Text>Temporary: Log Out</Text>
      </Pressable>
    </View>
  );
}