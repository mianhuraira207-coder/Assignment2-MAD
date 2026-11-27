import React, { useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import SignUpScreen from './screens/SignUpScreen';
import LoginScreen from './screens/LoginScreen';

export default function App() {
  // 'signup' is shown first when the app runs
  const [currentScreen, setCurrentScreen] = useState('signup');

  // Array of user objects: { fullName, email, password, dob, phone }
  const [users, setUsers] = useState([]);

  const handleRegister = (newUser) => {
    setUsers((prevUsers) => [...prevUsers, newUser]);
    setCurrentScreen('login'); // go to Login automatically after signup
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      {/* Screen switching with conditional rendering (no navigation library) */}
      {currentScreen === 'signup' ? (
        <SignUpScreen
          users={users}
          onRegister={handleRegister}
          goToLogin={() => setCurrentScreen('login')}
        />
      ) : (
        <LoginScreen
          users={users}
          goToSignUp={() => setCurrentScreen('signup')}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});
