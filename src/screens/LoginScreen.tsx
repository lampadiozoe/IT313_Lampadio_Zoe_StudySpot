import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { LoginNavProps } from "../navigation/types";
import { User } from "../types";
import { NAVY } from "../utils/occupancy";

type Props = LoginNavProps & { onLogin: (user: User) => void };

export default function LoginScreen({ onLogin }: Props) {
  const [name, setName] = useState("");
  const [section, setSection] = useState("");
  const [nameError, setNameError] = useState("");

  const handleLogin = () => {
    if (name.trim() === "") {
      setNameError("Please enter your name.");
      return;
    }
    setNameError("");
    onLogin({ name: name.trim(), section: section.trim() });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.logo}>
        <Text style={styles.logoText}>S</Text>
      </View>
      <Text style={styles.title}>StudySpot</Text>
      <Text style={styles.tagline}>Find and book a campus study space</Text>

      <View style={styles.form}>
        <Text style={styles.label}>Full name</Text>
        <TextInput
          style={[styles.input, nameError !== "" && styles.inputError]}
          placeholder="Enter your name"
          value={name}
          onChangeText={(text) => {
            setName(text);
            if (nameError !== "") setNameError("");
          }}
        />
        {nameError !== "" && <Text style={styles.error}>{nameError}</Text>}

        <Text style={styles.label}>Section</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., BSIT-3A"
          value={section}
          onChangeText={setSection}
          autoCapitalize="characters"
        />

        <Pressable style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Log In</Text>
        </Pressable>
        <Text style={styles.note}>
          Any non-empty name works (simulated sign-in).
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 24,
  },
  logo: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: NAVY,
    justifyContent: "center",
    alignItems: "center",
  },
  logoText: { color: "#F5B800", fontSize: 36, fontWeight: "bold" },
  title: { fontSize: 28, fontWeight: "bold", color: NAVY, marginTop: 12 },
  tagline: { fontSize: 13, color: "#666666", marginBottom: 24 },
  form: { width: "100%", maxWidth: 400 },
  label: { fontSize: 13, fontWeight: "600", color: NAVY, marginTop: 12 },
  input: {
    borderWidth: 1,
    borderColor: "#CCCCCC",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 4,
    fontSize: 15,
  },
  inputError: { borderColor: "#D64545" },
  error: { color: "#D64545", fontSize: 12, marginTop: 4 },
  button: {
    backgroundColor: NAVY,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 24,
  },
  buttonText: { color: "#FFFFFF", fontWeight: "bold", fontSize: 16 },
  note: { fontSize: 11, color: "#888888", textAlign: "center", marginTop: 12 },
});