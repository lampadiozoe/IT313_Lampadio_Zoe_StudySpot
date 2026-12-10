import React, { useState } from "react";
import {
  View, Text, Pressable, TextInput,
  StyleSheet, KeyboardAvoidingView,
  Platform, ScrollView, Alert
} from "react-native";

import { NativeStackScreenProps } from "@react-navigation/native-stack";
import {
  RootStackParamList,
  StudySpace,
  Booking
} from "../types";

type Props =
  NativeStackScreenProps<RootStackParamList, "Booking"> & {
    spaces: StudySpace[];
    bookings: Booking[];
    onBook: (booking: Booking) => void;
  };

export default function BookingScreen({
  navigation, route, spaces, bookings, onBook
}: Props) {
  const space = spaces.find(
    (item) => item.id === route.params.spaceId
  );

  const [slot, setSlot] = useState("");
  const [groupSize, setGroupSize] = useState(1);
  const [purpose, setPurpose] = useState("");
  const [errors, setErrors] = useState<string[]>([]);

  if (!space) {
    return <Text>Space not found.</Text>;
  }

  const today = new Date().toISOString().split("T")[0];

  const isBooked = (selectedSlot: string) => {
    return (
      space.bookedSlots.includes(selectedSlot) ||
      bookings.some(
        (booking) =>
          booking.date === today &&
          booking.slot === selectedSlot
      )
    );
  };

  const confirmBooking = () => {
    const newErrors: string[] = [];

    if (!slot) {
      newErrors.push("Please select a time slot.");
    }

    if (groupSize < 1 || groupSize > space.seats) {
      newErrors.push("Invalid group size.");
    }

    if (purpose.trim().length < 10) {
      newErrors.push("Purpose must be at least 10 characters.");
    }

    if (
      bookings.some(
        (booking) =>
          booking.date === today &&
          booking.slot === slot
      )
    ) {
      newErrors.push("This time conflicts with another booking.");
    }

    if (slot && isBooked(slot)) {
      newErrors.push("This slot is already booked.");
    }

    if (newErrors.length > 0) {
      setErrors(newErrors);
      return;
    }

    Alert.alert(
      "Confirm Booking",
      "Are you sure you want to book this space?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Confirm",
          onPress: () => {
            onBook({
              id: Date.now().toString(),
              spaceId: space.id,
              date: today,
              slot,
              groupSize,
              purpose: purpose.trim()
            });

            navigation.goBack();
          }
        }
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        style={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.spaceName}>{space.name}</Text>

        <Text style={styles.heading}>Time slot</Text>

        <View style={styles.slots}>
          {space.slots.map((item) => {
            const disabled = isBooked(item);

            return (
              <Pressable
                key={item}
                disabled={disabled}
                onPress={() => {
                  setSlot(item);
                  setErrors([]);
                }}
                style={[
                  styles.slot,
                  slot === item && styles.selected,
                  disabled && styles.disabled
                ]}
              >
                <Text style={disabled ? styles.disabledText : {}}>
                  {item}
                </Text>
                {disabled && (
                  <Text style={styles.small}>Booked</Text>
                )}
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.heading}>Group size</Text>

        <View style={styles.stepper}>
          <Pressable
            style={styles.stepButton}
            onPress={() =>
              setGroupSize((value) => Math.max(1, value - 1))
            }
          >
            <Text style={styles.stepText}>−</Text>
          </Pressable>

          <Text style={styles.number}>{groupSize}</Text>

          <Pressable
            style={styles.stepButton}
            onPress={() =>
              setGroupSize((value) =>
                Math.min(space.seats, value + 1)
              )
            }
          >
            <Text style={styles.stepText}>+</Text>
          </Pressable>

          <Text style={styles.small}>
            Maximum {space.seats} seats
          </Text>
        </View>

        <Text style={styles.heading}>Purpose of use</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your purpose..."
          value={purpose}
          onChangeText={(value) => {
            setPurpose(value);
            setErrors([]);
          }}
          multiline
        />

        <Text style={styles.small}>
          At least 10 characters.
        </Text>

        {errors.map((error) => (
          <Text key={error} style={styles.error}>
            {error}
          </Text>
        ))}

        <Pressable
          style={styles.button}
          onPress={confirmBooking}
        >
          <Text style={styles.buttonText}>
            Confirm Booking
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
    padding: 18
  },
  spaceName: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#1A1751"
  },
  heading: {
    fontWeight: "bold",
    color: "#1A1751",
    marginTop: 22,
    marginBottom: 10
  },
  slots: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8
  },
  slot: {
    borderWidth: 1,
    borderColor: "#CCC",
    padding: 10,
    borderRadius: 20
  },
  selected: {
    backgroundColor: "#1A1751",
    borderColor: "#1A1751"
  },
  disabled: {
    backgroundColor: "#DDD",
    borderColor: "#DDD"
  },
  disabledText: {
    color: "#999"
  },
  small: {
    fontSize: 11,
    color: "#777"
  },
  stepper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18
  },
  stepButton: {
    width: 38,
    height: 38,
    backgroundColor: "#EEEEF5",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center"
  },
  stepText: {
    fontSize: 23,
    color: "#1A1751"
  },
  number: {
    fontSize: 19,
    fontWeight: "bold"
  },
  input: {
    borderWidth: 1,
    borderColor: "#CCC",
    borderRadius: 9,
    padding: 12,
    minHeight: 90,
    textAlignVertical: "top"
  },
  error: {
    color: "red",
    marginTop: 8
  },
  button: {
    backgroundColor: "#1A1751",
    padding: 15,
    borderRadius: 9,
    marginTop: 25,
    marginBottom: 35
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold"
  }
});
