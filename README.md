<<<<<<< HEAD
# 🇳🇵 Sadak Sathi — Transit & Community App

Sadak Sathi is a smart travel companion for Kathmandu Valley, helping commuters find bus routes, track public transit in real-time, and report/view community-driven road updates.

This project is a monorepo consisting of a **React Native (Expo)** mobile application and a **Django REST Framework** backend.

---

## 🚀 How to Run the App

To see the UI/UX in action, you need both the backend and frontend running, and a device (emulator or phone) to view it.

### 1. Start the Backend (API)
The backend provides all the data (routes, traffic, events) to the app.
```bash
cd backend
python -m venv venv
# Activate virtual environment:
# Windows: venv\Scripts\activate  |  macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
python manage.py runserver 8000
```
*API will be available at: `http://localhost:8000/api/`*

### 2. Start the Mobile Frontend
```bash
cd mobile
npm install
npx expo start
```

### 3. View the UI/UX
Once the Expo server is running, you need a screen to show the app:
*   **Android Emulator**: Open Android Studio, start an emulator, then press **`a`** in your terminal.
*   **Physical Phone**: Download the **Expo Go** app and scan the QR code displayed in your terminal.

---

## ✨ Features Implemented

### 🔑 Authentication
*   **Login & Sign-Up**: Fully designed screens with phone/email support and mock social login (Google/Facebook).
*   **Auth State**: Managed via Zustand to handle secure navigation between login and the main app.

### 🏠 Home Dashboard
*   **Search**: Unified search for routes, stops, and bus numbers.
*   **Live Map Preview**: Real-time traffic alerts and a quick link to the full interactive map.
*   **Quick Actions**: Tile-based navigation for reporting issues, finding routes, and checking updates.

### 📰 Events & Community
*   **Community Feed**: A place for users to share and view real-time traffic alerts and road hazards (potholes, flooding, construction).
*   **Urgent Alerts**: High-severity traffic incidents are highlighted for commuter safety.

### 🗺️ Live Map & Tracking
*   **Interactive Map**: Visual tracking of buses and road issues using MapLibre (falls back to list view in standard Expo Go).
*   **Nearby Vehicles**: Real-time ETA and plate numbers for buses on your route.

### 👤 User Profile & Settings
*   **Stats Dashboard**: Track your trips, reports, and community contributions.
*   **Localization**: Full support for both **English** and **Nepali (नेपाली)** languages.
*   **About Us**: Dedicated section explaining the mission to improve Nepal's transit ecosystem.

---

## 🛠️ Project Structure

```
sadak-sathi/
  ├── backend/           # Django + DRF
  │   ├── manage.py
  │   ├── sadak_sathi/   # Project settings & URL routing
  │   └── api/           # App logic (Mock data, Views, Serializers)
  │
  └── mobile/            # React Native (Expo)
      ├── src/
      │   ├── app/       # Navigation & App entry
      │   ├── screens/   # UI Pages (Auth, Home, Events, Map, Profile)
      │   ├── features/  # Zustand stores & logic
      │   ├── theme/     # Global colors, typography, and spacing
      │   └── components/# Reusable UI elements (Button, Input, Card)
      └── assets/        # Images, icons, and brand logo
```

---

## 🏗️ Phase 2 Roadmap
*   **Database Integration**: Migrate mock memory storage to PostgreSQL + PostGIS.
*   **Live Tracking**: Implement WebSockets for real-time GPS coordinates of transit vehicles.
*   **Production Build**: Configure Expo Dev Clients for full MapLibre native support.
*   **Real Auth**: Integrate JWT tokens and secure user registration.
=======
# collage-project
dev rumble 2.o project 
>>>>>>> 4d02d275d4ebb10255eaa56c299b9693fd6c8363
