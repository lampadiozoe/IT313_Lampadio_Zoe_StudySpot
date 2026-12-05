import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { TabParamList } from "./types";
import { Booking, User } from "../types";
import { NAVY } from "../utils/occupancy";
import ExploreScreen from "../screens/ExploreScreen";
import BookingsScreen from "../screens/BookingsScreen";
import ProfileScreen from "../screens/ProfileScreen";

const Tab = createBottomTabNavigator<TabParamList>();

type Props = {
  user: User;
  favorites: string[];
  bookings: Booking[];
  onToggleFavorite: (spaceId: string) => void;
  onCancelBooking: (bookingId: string) => void;
  onLogout: () => void;
};

export default function MainTabs({
  user,
  favorites,
  bookings,
  onToggleFavorite,
  onCancelBooking,
  onLogout,
}: Props) {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: NAVY,
        headerStyle: { backgroundColor: NAVY },
        headerTintColor: "#FFFFFF",
      }}
    >
      <Tab.Screen
        name="Explore"
        options={{
          title: "Explore Spaces",
          tabBarLabel: "Explore",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search" color={color} size={size} />
          ),
        }}
      >
        {(props) => (
          <ExploreScreen
            {...props}
            favorites={favorites}
            onToggleFavorite={onToggleFavorite}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Bookings"
        options={{
          title: "My Bookings",
          tabBarLabel: "Bookings",
          tabBarBadge: bookings.length > 0 ? bookings.length : undefined,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="calendar" color={color} size={size} />
          ),
        }}
      >
        {(props) => (
          <BookingsScreen
            {...props}
            bookings={bookings}
            onCancelBooking={onCancelBooking}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Profile"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" color={color} size={size} />
          ),
        }}
      >
        {(props) => (
          <ProfileScreen
            {...props}
            user={user}
            favorites={favorites}
            bookings={bookings}
            onLogout={onLogout}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}