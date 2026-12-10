import React from "react";
import { View, Text } from "react-native";
import {
  NavigationContainer
} from "@react-navigation/native";
import {
  createNativeStackNavigator
} from "@react-navigation/native-stack";
import {
  createBottomTabNavigator
} from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import {
  RootStackParamList,
  TabParamList,
  User,
  Booking,
  StudySpace
} from "../types";

import LoginScreen from "../screens/LoginScreen";
import ExploreScreen from "../screens/ExploreScreen";
import BookingsScreen from "../screens/BookingsScreen";
import ProfileScreen from "../screens/ProfileScreen";
import SpaceDetailsScreen from "../screens/SpaceDetailsScreen";
import BookingScreen from "../screens/BookingScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

type Props = {
  user: User | null;
  spaces: StudySpace[];
  favorites: string[];
  bookings: Booking[];
  onLogin: (name: string, section: string) => void;
  onLogout: () => void;
  onFavorite: (id: string) => void;
  onBook: (booking: Booking) => void;
  onCancel: (id: string) => void;
};

function MainTabs(props: Props) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: true,
        tabBarActiveTintColor: "#1A1751",
        tabBarInactiveTintColor: "#888",
        tabBarIcon: ({ color, size }) => {
          const icons: Record<string, keyof typeof Ionicons.glyphMap> = {
            Explore: "search-outline",
            Bookings: "calendar-outline",
            Profile: "person-outline"
          };

          return (
            <Ionicons
              name={icons[route.name]}
              size={size}
              color={color}
            />
          );
        }
      })}
    >
      <Tab.Screen name="Explore">
        {(screenProps) => (
          <ExploreScreen
            {...screenProps}
            spaces={props.spaces}
            favorites={props.favorites}
            onFavorite={props.onFavorite}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Bookings"
        options={{
          tabBarBadge: props.bookings.length || undefined
        }}
      >
        {(screenProps) => (
          <BookingsScreen
            {...screenProps}
            spaces={props.spaces}
            bookings={props.bookings}
            onCancel={props.onCancel}
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="Profile">
        {(screenProps) => (
          <ProfileScreen
            {...screenProps}
            user={props.user!}
            favorites={props.favorites}
            bookings={props.bookings}
            onLogout={props.onLogout}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function AppNavigator(props: Props) {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!props.user ? (
          <Stack.Screen name="Login" options={{ headerShown: false }}>
            {(screenProps) => (
              <LoginScreen
                {...screenProps}
                onLogin={props.onLogin}
              />
            )}
          </Stack.Screen>
        ) : (
          <>
            <Stack.Screen name="Main" options={{ headerShown: false }}>
              {() => <MainTabs {...props} />}
            </Stack.Screen>

            <Stack.Screen
              name="SpaceDetails"
              options={{ title: "Space Details" }}
            >
              {(screenProps) => (
                <SpaceDetailsScreen
                  {...screenProps}
                  spaces={props.spaces}
                  favorites={props.favorites}
                  onFavorite={props.onFavorite}
                />
              )}
            </Stack.Screen>

            <Stack.Screen
              name="Booking"
              options={{
                title: "Book Space",
                presentation: "modal",
                headerBackTitle: "Cancel"
              }}
            >
              {(screenProps) => (
                <BookingScreen
                  {...screenProps}
                  spaces={props.spaces}
                  bookings={props.bookings}
                  onBook={props.onBook}
                />
              )}
            </Stack.Screen>
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
