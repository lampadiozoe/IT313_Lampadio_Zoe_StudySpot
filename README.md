
# StudySpot

## Project Description

StudySpot is a campus study-space finder and booking mobile application built using React Native, Expo, and TypeScript.

It helps students find available study spaces, check occupancy, and reserve time slots.

## Features

- Student login
- Explore study spaces
- Search and filters
- Building-based study-space list
- Occupancy indicators
- Best Match recommendation
- Space details
- Booking form with validation
- My Bookings
- Booking cancellation
- Student profile
- Favorites
- Booking reminders
- Responsive layout
- Smart Conflict Warning

## Navigation Structure

Root Native Stack:
- Login
- Main
- SpaceDetails
- Booking (Modal)

Main Bottom Tabs:
- Explore
- Bookings
- Profile

## Route Parameters

SpaceDetails:
- spaceId: string

Booking:
- spaceId: string

## Best Match Rule

The application recommends the Quiet study space with the lowest occupancy that still has an available time slot.

The recommendation updates based on the current search and filters.

## Additional Enhancement

Smart Conflict Warning checks if the student already has a booking at the same time and date before allowing another booking.

## Technologies Used

- React Native
- Expo
- TypeScript
- React Navigation 7
- Expo Vector Icons

## Installation

1. Clone the repository.
2. Open the project folder.
3. Install dependencies:

npm install

4. Start the application:

npx expo start

## Screenshots

### Login
![Login Screen](screenshots/login.png)


### Explore 
![Explore](screenshots/Explore.png)

![Explore1](screenshots/Explore1.png)

### Space Details
![SpaceDetails](screenshots/Space Details.png)

### Booking
![Bookings](screenshots/Bookings.png)

### My Bookings
![MyBookings](screenshots/My Bookings.png)

### Pofile
![Profile](screenshots/Profile.png)

