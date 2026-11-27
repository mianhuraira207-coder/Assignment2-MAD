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

export default function LoginScreen({ users, goToSignUp }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password) {
      showAlert('Missing Fields', 'Please enter email and password.');
      return;
    }

    // Match entered credentials with users stored in the array
    const foundUser = users.find(
      (u) => u.email === cleanEmail && u.password === password
    );

    if (foundUser) {
      showAlert('Success', 'User login successfully');
      setEmail('');
      setPassword('');
    } else {
      showAlert('Error', 'User not found');
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        {/* Logo */}
        <View style={styles.logoRow}>
          <View style={styles.logoIcon}>
            <View style={styles.logoInner} />
          </View>
          <Text style={styles.logoText}>Logoipsum</Text>
        </View>

        <Text style={styles.title}>Sign in to your{'\n'}Account</Text>
        <Text style={styles.subtitle}>Enter your email and password to log in</Text>

        <CustomInput
          label="Email"
          placeholder="Loisbecket@gmail.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <CustomInput
          label="Password"
          placeholder="*******"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity
          style={styles.forgot}
          onPress={() => showAlert('Forgot Password', 'Password reset is not available yet.')}
        >
          <Text style={styles.forgotText}>Forgot Password ?</Text>
        </TouchableOpacity>

        <CustomButton title="Log In" onPress={handleLogin} />

        {/* Or divider */}
        <View style={styles.dividerRow}>
          <View style={styles.line} />
          <Text style={styles.orText}>Or</Text>
          <View style={styles.line} />
        </View>

        <CustomButton
          title="Continue with Google"
          variant="outline"
          onPress={() => showAlert('Google', 'Google sign-in coming soon.')}
          icon={<Text style={styles.googleG}>G</Text>}
        />
        <CustomButton
          title="Continue with Facebook"
          variant="outline"
          onPress={() => showAlert('Facebook', 'Facebook sign-in coming soon.')}
          icon={
            <View style={styles.fbCircle}>
              <Text style={styles.fbF}>f</Text>
            </View>
          }
        />

        <View style={{ flex: 1 }} />

        <FooterLink
          message="Don't have an account?"
          linkText="Sign Up"
          onPress={goToSignUp}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
    backgroundColor: '#FFFFFF',
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 28,
  },
  logoIcon: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderBottomLeftRadius: 11,
    borderBottomRightRadius: 11,
    backgroundColor: '#375DFB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  logoInner: {
    width: 6,
    height: 10,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
  },
  logoText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1C1E',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1A1C1E',
    lineHeight: 40,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 13,
    color: '#6C7278',
    marginBottom: 28,
  },
  forgot: {
    alignSelf: 'flex-end',
    marginTop: -4,
    marginBottom: 16,
  },
  forgotText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4D81E7',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#EDF1F3',
  },
  orText: {
    marginHorizontal: 12,
    fontSize: 12,
    color: '#6C7278',
  },
  googleG: {
    fontSize: 18,
    fontWeight: '800',
    color: '#EA4335',
  },
  fbCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#1877F2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fbF: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 14,
    marginTop: 2,
  },
});
