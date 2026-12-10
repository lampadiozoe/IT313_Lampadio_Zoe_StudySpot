import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";

import AppNavigator from "./src/navigation/AppNavigator";
import { spaces as initialSpaces } from "./src/data/spaces";
import { User, Booking, StudySpace } from "./src/types";

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [studySpaces, setStudySpaces] =
    useState<StudySpace[]>(initialSpaces);

  const handleLogin = (name: string, section: string) => {
    setUser({ fullName: name, section });
  };

  const handleLogout = () => {
    setUser(null);
    setFavorites([]);
    setBookings([]);
    setStudySpaces(initialSpaces);
  };

  const handleFavorite = (id: string) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const handleBook = (booking: Booking) => {
    setBookings((previous) => [...previous, booking]);

    setStudySpaces((previous) =>
      previous.map((space) =>
        space.id === booking.spaceId
          ? {
              ...space,
              bookedSlots: [...space.bookedSlots, booking.slot]
            }
          : space
      )
    );
  };

  const handleCancel = (id: string) => {
    const booking = bookings.find((item) => item.id === id);

    if (!booking) return;

    setBookings((previous) =>
      previous.filter((item) => item.id !== id)
    );

    setStudySpaces((previous) =>
      previous.map((space) =>
        space.id === booking.spaceId
          ? {
              ...space,
              bookedSlots: space.bookedSlots.filter(
                (slot) => slot !== booking.slot
              )
            }
          : space
      )
    );
  };

  return (
    <>
      <StatusBar style="dark" />

      <AppNavigator
        user={user}
        spaces={studySpaces}
        favorites={favorites}
        bookings={bookings}
        onLogin={handleLogin}
        onLogout={handleLogout}
        onFavorite={handleFavorite}
        onBook={handleBook}
        onCancel={handleCancel}
      />
    </>
  );
}
