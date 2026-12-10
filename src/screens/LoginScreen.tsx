import React, { useState } from "react";
import {
  View, Text, TextInput, Pressable,
  StyleSheet, KeyboardAvoidingView, Platform
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types";

type Props = NativeStackScreenProps<RootStackParamList, "Login"> & {
  onLogin: (name: string, section: string) => void;
};

export default function LoginScreen({ onLogin }: Props) {
  const [name, setName] = useState("");
  const [section, setSection] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!section.trim()) {
      setError("Please enter your section.");
      return;
    }

    setError("");
    onLogin(name.trim(), section.trim());
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.content}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>S</Text>
        </View>

        <Text style={styles.title}>StudySpot</Text>
        <Text style={styles.subtitle}>
          Find your perfect campus study space.
        </Text>

        <Text style={styles.label}>Full name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Section</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. BSIT-3R2"
          value={section}
          onChangeText={setSection}
        />

        {error ? (
          <Text style={styles.error}>{error}</Text>
        ) : null}

        <Pressable style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Log In</Text>
        </Pressable>

        <Text style={styles.note}>
          Sign in to explore campus study spaces.
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "center"
  },
  content: {
    padding: 28
  },
  avatar: {
    alignSelf: "center",
    backgroundColor: "#1A1751",
    width: 70,
    height: 70,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center"
  },
  avatarText: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold"
  },
  title: {
    fontSize: 27,
    fontWeight: "bold",
    textAlign: "center",
    color: "#1A1751",
    marginTop: 15
  },
  subtitle: {
    textAlign: "center",
    color: "#777",
    marginBottom: 30
  },
  label: {
    fontWeight: "600",
    marginBottom: 7,
    marginTop: 12
  },
  input: {
    borderWidth: 1,
    borderColor: "#CCC",
    borderRadius: 9,
    padding: 13
  },
  error: {
    color: "red",
    marginTop: 10
  },
  button: {
    backgroundColor: "#1A1751",
    padding: 15,
    borderRadius: 9,
    marginTop: 22
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center"
  },
  note: {
    textAlign: "center",
    color: "#888",
    marginTop: 20,
    fontSize: 12
  }
});
