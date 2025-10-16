<!--
README for the Animal Photo App project.
This document describes the app features, structure, and setup instructions.


# 🐾 Animal Photo App

 Short description
A **React Native (Expo)** mobile application that allows users to take, view, and share animal photos.
It also includes a search feature that fetches animal images from the Unsplash API.


## 🚀 Features
List of main features
- 📸 Capture photos using the device camera
- 🖼️ View and share both local and online images
- 🔍 Search for animal photos using the Unsplash API
- 🎨 Modern design with custom buttons and photo frames
- 🧩 Modular architecture (components, hooks, services, styles)

---

## 🧱 Project Structure
Folder structure explanation
src/
┣ components/ # Reusable UI components (Button, Input, PhotoView)
┣ hooks/ # Custom React hooks (usePhoto, useUnsplash)
┣ navigation/ # Navigation setup using React Navigation (Stack Navigator)
┣ screens/ # Main app screens (CameraScreen, PreviewScreen)
┣ services/ # API integrations (camera, Unsplash)
┣ styles/ # Component-specific style files
┗ utils/ # Utility/helper functions

php-template
Copiar código

---

## 🧩 Technologies
List of technologies and libraries used
- React Native (Expo)
- Expo Camera / FileSystem / Sharing
- React Navigation
- React Hooks and Context API
- Unsplash API

---

## ⚙️ Installation
Instructions for cloning and running the app
```bash
git clone https://github.com/your-username/react-native-animal-photo-app.git
cd react-native-animal-photo-app
npm install
npx expo start
<!-- Final note or contribution info (optional)
💡 Notes
This project was created for a technical React Native challenge, showcasing best practices in modular architecture, clean UI, and API integration.
-->
