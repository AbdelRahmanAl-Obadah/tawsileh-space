# Tawsileh - Simplify Carpooling in Irbid, Jordan

[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Language](https://img.shields.io/badge/Language-JavaScript-yellowgreen.svg)](https://www.javascript.com/)
[![Version](https://img.shields.io/badge/Version-1.0-green.svg)](https://github.com/YOUR_USERNAME/tawsileh/releases)

Tawsileh is a carpooling platform specifically designed for the city of Irbid, Jordan. It addresses the challenge of high transportation costs and limited public transit options by enabling users to share rides with trusted individuals, reducing expenses and promoting community connectivity.

## Table of Contents
- [Overview](#overview)
- [Why This Project Matters](#why-this-project-matters)
- [Features](#features)
  - [User Authentication & Profiles](#user-authentication--profiles)
  - [Ride Sharing](#ride-sharing)
  - [Notifications System](#notifications-system)
  - [Admin Dashboard](#admin-dashboard)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Folder Structure](#folder-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Project](#running-the-project)
- [Usage](#usage)
- [Screenshots](#screenshots)
- [API Documentation](#api-documentation)
- [Testing](#testing)
- [Roadmap / Future Ideas](#roadmap--future-ideas)
- [Contributing](#contributing)
- [License](#license)
- [Author](#author)

## Why This Project Matters
Tawsileh addresses a significant challenge faced by residents of Irbid, Jordan: the high cost and limited availability of public transportation. Many individuals rely on personal vehicles for daily commutes to work, school, or other essential activities. The platform aims to alleviate this burden by fostering carpooling communities, which not only reduces individual expenses but also contributes to environmental sustainability.

The primary user group includes university students, office workers, and anyone who frequently travels in the city. By connecting these individuals through a reliable, easy-to-use interface, Tawsileh provides an accessible solution that enhances both financial well-being and social interaction within Irbid's vibrant community.

## Features
### User Authentication & Profiles
- **User Registration**: Users can easily sign up using their email address or Google account.
- **Profile Management**: Once authenticated, users can manage their profile information, including personal details and contact preferences.
- **Authentication Persistence**: The system maintains user sessions through Firebase authentication to ensure seamless access across multiple devices.

### Ride Sharing
- **Create Rides**: Users can create ride offers specifying pickup locations, drop-off points, available seats, and estimated costs.
- **View Available Rides**: A comprehensive list of rides is displayed based on the user's location and preferences. This feature allows users to search for suitable rides efficiently.
- **Joining Rides**: Once a user finds an appropriate ride offer, they can join it directly from their profile or notifications.

### Notifications System
- **Push Notifications**: Tawsileh uses Firebase Cloud Messaging (FCM) to send real-time updates and alerts about new ride offers, upcoming trips, and other important information.
- **In-App Notifications**: Users receive in-app notifications for critical events such as ride confirmations and cancellations.

### Admin Dashboard
- **Dashboard Access**: Administrators have access to a dedicated admin panel where they can monitor user activities, manage ride requests, and handle customer support inquiries.
- **User Management**: The dashboard includes tools for managing user accounts, including the ability to deactivate or delete profiles if necessary.

## Architecture
Tawsileh is designed as a client-side JavaScript application with no backend server. The architecture leverages Firebase's Firestore database and authentication services to manage user data, ride requests, and notifications seamlessly.

### Major Components:
1. **Client-Side Application**:
   - Utilizes HTML, CSS, and JavaScript for rendering the UI.
   - Implements Firebase SDKs for real-time data synchronization and user management.
2. **Firebase Authentication**:
   - Manages user sessions, authentication state, and profile creation using Firebase Auth.
3. **Firestore Database**:
   - Stores ride requests, user profiles, and other relevant data in a structured manner.
4. **Push Notifications**:
   - Sends real-time updates to users via Firebase Cloud Messaging (FCM).

### Data Flow & Control:
- Users interact with the front-end application through HTML/CSS/JavaScript interfaces.
- Authentication details are handled by Firebase Auth and stored securely.
- Ride requests, profile data, and notification logs are persisted in Firestore.
- Notifications are triggered based on user activities using FCM.

## Tech Stack
| Technology | Purpose | Version |
| ---------- | ------- | ------- |
| JavaScript | Front-end development | 1.0 |
| HTML      | Web page structure       | 5.0 |
| CSS       | Styling                  | 3.0 |
| Firebase   | Authentication & Database | 10.7.1 |

## Folder Structure
```
tawsileh/
├── admin.html          # Admin dashboard UI
├── admin.js            # Admin-specific functionality and management scripts
├── app.js              # Unified application module, merges individual modules for compatibility
├── auth.js             # User authentication logic
├── CODE_OF_CONDUCT.md  # Code of conduct guidelines for contributors
├── CONTRIBUTING.md     # Guidelines for contributing to the project
├── create-ride.html    # UI for creating ride offers
├── Firebaseconfig.js   # Configuration file for connecting with Firebase services
├── firestore.rules     # Firestore security rules
├── helpers.js          # Utility functions and helper methods
├── icons.js            # SVG icon definitions used throughout the application
├── index.html          # Main landing page of the app
├── LICENSE             # License details (MIT)
├── login.html          # User login UI
├── manifest.json       # Web app manifest file for PWA support
├── nav-init.js         # Navigation initialization logic
├── notifications.html  # Notifications management UI
├── notifications.js    # Notification handling functionality
├── profile.html        # User profile editing and viewing UI
└── README.md           # Comprehensive documentation of the project
```

## Prerequisites
- **Node.js**: Ensure Node.js is installed (version >=14)
- **npm or yarn**: Package manager for installing dependencies
- **Firebase Account**: Create a Firebase account to obtain necessary configuration details.
  - [Firebase Console](https://console.firebase.google.com/)

## Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/tawsileh.git
   cd tawsileh
   ```
2. Install dependencies:
   ```bash
   npm install (or yarn install)
   ```
3. Configure Firebase credentials:
   - Open `Firebaseconfig.js`
   - Replace placeholder API keys with your actual Firebase project's configuration.
4. Initialize Firestore and other Firebase services as required.

## Configuration
- **Environment Variables**:
  No environment variables are used in this project.
  
- **Config File Values**:
  - `apiKey`: Obtain from your Firebase console settings page under the "Project Settings" tab.
  - `authDomain`, `projectId`, `storageBucket`, etc.: These values should be obtained and filled out from your Firebase project configuration.

## Running the Project
### Development Mode
To run Tawsileh in development mode:
```bash
npm start (or yarn start)
```
The application will be available at http://localhost:3000. Verify that all UI components are rendering correctly, and user interactions are functioning as expected.

### Production Mode
For production deployment, ensure your Firebase project is properly configured to handle live traffic. Use the following command to deploy:
```bash
firebase deploy --only hosting
```

## Usage
- **User Authentication**: Users can sign up or log in using their email address or Google account.
  ```javascript
  // Sign Up Example
  createUserWithEmailAndPassword(auth, 'user@example.com', 'password')
    .then((userCredential) => {
      const user = userCredential.user;
      console.log('User signed up:', user);
    })
    .catch((error) => {
      console.error(error.message);
    });
  
  // Login Example
  signInWithEmailAndPassword(auth, 'user@example.com', 'password')
    .then((userCredential) => {
      const user = userCredential.user;
      console.log('User logged in:', user);
    })
    .catch((error) => {
      console.error(error.message);
    });
  ```

- **Creating a Ride Offer**:
  ```javascript
  // Create Ride Example
  await setDoc(doc(db, 'rides', rideId), {
    userId: user.uid,
    pickupLocation: { lat: 32.5874, lng: 35.9041 },
    dropoffLocation: { lat: 32.6074, lng: 35.9071 },
    seatsAvailable: 3,
    costPerSeat: 10
  });
  ```

- **Joining a Ride**:
  ```javascript
  // Join Ride Example
  await setDoc(doc(db, 'rides', rideId, 'riders', userId), {
    userId,
    status: 'confirmed'
  });
  ```

## Screenshots
(No screenshots provided)

## API Documentation
Tawsileh does not expose public APIs. All data interactions are handled through Firebase SDKs within the client-side JavaScript application.

## Testing
Currently, no automated testing framework is integrated into Tawsileh. Manual testing and user feedback are used to ensure functionality and reliability.

## Roadmap / Future Ideas
- **Enhanced User Interface**: Improve UI/UX for better accessibility and user engagement.
- **Multi-Language Support**: Implement support for additional languages beyond Arabic to cater to a broader audience.
- **Advanced Search Filters**: Introduce more sophisticated search filters for ride offers, such as time slots and specific locations.

## Contributing
Contributions are welcome! Please follow the guidelines outlined in [CONTRIBUTING.md](CONTRIBUTING.md) before submitting any pull requests or issues.

## License
This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

## Author
- **Your Name** - [@yourusername](https://github.com/yourusername)

Tawsileh aims to make carpooling accessible and beneficial for everyone in Irbid, Jordan. Join us in making daily commutes more cost-effective and environmentally friendly!