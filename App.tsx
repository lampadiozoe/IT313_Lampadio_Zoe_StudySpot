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
  const [favorites, setFavorites] = useState<string[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);

  const toggleFavorite = (spaceId: string) => {
    setFavorites((current) =>
      current.includes(spaceId)
        ? current.filter((id) => id !== spaceId)
        : [...current, spaceId]
    );
  };

  const addBooking = (booking: Booking) => {
    setBookings((current) => [...current, booking]);
  };

  const cancelBooking = (bookingId: string) => {
    setBookings((current) => current.filter((b) => b.id !== bookingId));
  };

  const logout = () => {
    setUser(null);
    setFavorites([]);
    setBookings([]);
  };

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
                <MainTabs
                  user={user}
                  favorites={favorites}
                  bookings={bookings}
                  onToggleFavorite={toggleFavorite}
                  onCancelBooking={cancelBooking}
                  onLogout={logout}
                />
              )}
            </Stack.Screen>
           <Stack.Screen name="SpaceDetails" options={{ title: "Space Details" }}>
  {(props) => (
    <SpaceDetailsScreen
      {...props}
      favorites={favorites}
      onToggleFavorite={toggleFavorite}
    />
  )}
</Stack.Screen>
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