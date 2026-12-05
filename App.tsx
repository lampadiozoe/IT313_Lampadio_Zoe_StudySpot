import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList } from "./src/navigation/types";
import { Booking, User } from "./src/types";
import { NAVY } from "./src/utils/occupancy";
import MainTabs from "./src/navigation/MainTabs";
import LoginScreen from "./src/screens/LoginScreen";
import SpaceDetailsScreen from "./src/screens/SpaceDetailsScreen";
import BookingScreen from "./src/screens/BookingScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [bookings] = useState<Booking[]>([]);

  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: NAVY },
          headerTintColor: "#FFFFFF",
        }}
      >
        {user === null ? (
          <Stack.Screen name="Login" options={{ headerShown: false }}>
            {(props) => <LoginScreen {...props} onLogin={setUser} />}
          </Stack.Screen>
        ) : (
          <>
            <Stack.Screen name="Main" options={{ headerShown: false }}>
              {() => (
                <MainTabs bookings={bookings} onLogout={() => setUser(null)} />
              )}
            </Stack.Screen>
            <Stack.Screen
              name="SpaceDetails"
              component={SpaceDetailsScreen}
              options={{ title: "Space Details" }}
            />
            <Stack.Screen
              name="Booking"
              component={BookingScreen}
              options={{ title: "Book Space", presentation: "modal" }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}