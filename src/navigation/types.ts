import type { CompositeScreenProps, NavigatorScreenParams } from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";

export type TabParamList = {
  Explore: undefined;
  Bookings: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Login: undefined;
  Main: NavigatorScreenParams<TabParamList>;
  SpaceDetails: { spaceId: string };
  Booking: { spaceId: string };
};

// Screens inside the root stack
export type LoginNavProps = NativeStackScreenProps<RootStackParamList, "Login">;
export type SpaceDetailsNavProps = NativeStackScreenProps<RootStackParamList, "SpaceDetails">;
export type BookingNavProps = NativeStackScreenProps<RootStackParamList, "Booking">;

// Screens inside the tabs (they can also reach the root stack)
type TabScreenProps<T extends keyof TabParamList> = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, T>,
  NativeStackScreenProps<RootStackParamList>
>;
export type ExploreNavProps = TabScreenProps<"Explore">;
export type BookingsNavProps = TabScreenProps<"Bookings">;
export type ProfileNavProps = TabScreenProps<"Profile">;