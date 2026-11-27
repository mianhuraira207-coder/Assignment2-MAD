import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import FooterLink from '../components/FooterLink';
import showAlert from '../utils/showAlert';

export default function SignUpScreen({ users, onRegister, goToLogin }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    const cleanEmail = email.trim().toLowerCase();

    if (!fullName.trim() || !cleanEmail || !password) {
      showAlert('Missing Fields', 'Full Name, Email and Password are required.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) {
      showAlert('Invalid Email', 'Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      showAlert('Weak Password', 'Password must be at least 6 characters.');
      return;
    }
    if (users.some((u) => u.email === cleanEmail)) {
      showAlert('Already Registered', 'An account with this email already exists.');
      return;
    }

    const newUser = {
      fullName: fullName.trim(),
      email: cleanEmail,
      password,
      dob: dob.trim(),
      phone: phone.trim(),
    };

    showAlert('Success', 'Account created successfully. Please log in.');
    onRegister(newUser); // saves to array in App.js and switches to Login

    // clear form
    setFullName('');
    setEmail('');
    setDob('');
    setPhone('');
    setPassword('');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <TouchableOpacity onPress={goToLogin} hitSlop={10} style={styles.back}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Sign up</Text>
        <Text style={styles.subtitle}>Create an account to continue!</Text>

        <CustomInput
          label="Full Name"
          placeholder="Lois Becket"
          value={fullName}
          onChangeText={setFullName}
          autoCapitalize="words"
        />
        <CustomInput
          label="Email"
          placeholder="Loisbecket@gmail.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <CustomInput
          label="Birth of date"
          placeholder="18/03/2024"
          value={dob}
          onChangeText={setDob}
          keyboardType="numbers-and-punctuation"
          rightIcon="📅"
        />
        <CustomInput
          label="Phone Number"
          placeholder="(454) 726-0592"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          leftElement={
            <Text style={styles.flag}>
              🇬🇧 <Text style={styles.chevron}>⌄</Text>
            </Text>
          }
        />
        <CustomInput
          label="Set Password"
          placeholder="*******"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <View style={{ marginTop: 8 }}>
          <CustomButton title="Register" onPress={handleRegister} />
        </View>

        <FooterLink
          message="Already have an account?"
          linkText="Login"
          onPress={goToLogin}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
    backgroundColor: '#FFFFFF',
  },
  back: {
    alignSelf: 'flex-start',
    marginBottom: 24,
  },
  backArrow: {
    fontSize: 24,
    color: '#1A1C1E',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1A1C1E',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13,
    color: '#6C7278',
    marginBottom: 24,
  },
  flag: {
    fontSize: 16,
  },
  chevron: {
    fontSize: 12,
    color: '#ACB5BB',
  },
});
