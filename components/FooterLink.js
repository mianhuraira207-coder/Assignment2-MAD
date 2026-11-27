import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

/**
 * Reusable "Already have an account? Login" / "Don't have an account? Sign Up" row.
 * Props: message, linkText, onPress
 */
export default function FooterLink({ message, linkText, onPress }) {
  return (
    <View style={styles.row}>
      <Text style={styles.message}>{message} </Text>
      <TouchableOpacity onPress={onPress} hitSlop={10}>
        <Text style={styles.link}>{linkText}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 16,
  },
  message: {
    fontSize: 13,
    color: '#6C7278',
  },
  link: {
    fontSize: 13,
    color: '#4D81E7',
    fontWeight: '600',
  },
});
