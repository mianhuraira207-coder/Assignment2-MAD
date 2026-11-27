# Assignment 2 – React Native Sign Up & Login App (UMT – MAD)

Two-screen React Native app (Sign Up + Login) built with core components only.

## Features
- Sign Up screen shown first; screens switch via **conditional rendering** (no React Navigation)
- Reusable components: `CustomInput`, `CustomButton`, `FooterLink` (differences handled by props)
- Users stored in an **array of objects** with `useState` (fullName, email, password, dob, phone)
- Multiple users supported; duplicate emails blocked
- After Register → Login screen opens automatically
- Login matches email + password → `User login successfully` / `User not found`
- No Redux, no Context API, no external UI libraries

## Structure
```
App.js
components/
  CustomInput.js
  CustomButton.js
  FooterLink.js
screens/
  SignUpScreen.js
  LoginScreen.js
```

## Run (Expo)
```bash
npx create-expo-app@latest Assignment2 --template blank
cd Assignment2
# copy App.js, components/ and screens/ into the project (replace App.js)
npx expo start
```
Scan the QR code with Expo Go.
