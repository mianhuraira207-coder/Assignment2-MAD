import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';

/**
 * Reusable button.
 * Props:
 *  title    -> button text
 *  onPress  -> press handler
 *  variant  -> 'primary' (blue filled) | 'outline' (white with border, for social logins)
 *  icon     -> optional element rendered before the title (e.g. Google / Facebook logo)
 */
export default function CustomButton({ title, onPress, variant = 'primary', icon }) {
  const isPrimary = variant === 'primary';

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.button, isPrimary ? styles.primary : styles.outline]}
    >
      <View style={styles.content}>
        {icon ? <View style={styles.icon}>{icon}</View> : null}
        <Text style={[styles.text, isPrimary ? styles.primaryText : styles.outlineText]}>
          {title}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 48,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 8,
  },
  primary: {
    backgroundColor: '#1D61E7',
    shadowColor: '#253EA7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  outline: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EFF0F6',
    shadowColor: '#F4F5FA',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 3,
    elevation: 1,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: 10,
  },
  text: {
    fontSize: 15,
    fontWeight: '600',
  },
  primaryText: {
    color: '#FFFFFF',
  },
  outlineText: {
    color: '#1A1C1E',
  },
});
