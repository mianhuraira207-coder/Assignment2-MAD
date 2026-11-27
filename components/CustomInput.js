import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

/**
 * Reusable input field.
 * Props:
 *  label, placeholder, value, onChangeText
 *  secureTextEntry  -> password field with show/hide eye toggle
 *  keyboardType     -> 'default' | 'email-address' | 'phone-pad' | 'numeric'
 *  rightIcon        -> text/emoji shown on the right (e.g. calendar)
 *  leftElement      -> element shown on the left (e.g. country flag picker)
 *  autoCapitalize
 */
export default function CustomInput({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
  rightIcon,
  leftElement,
  autoCapitalize = 'none',
}) {
  const [hidden, setHidden] = useState(secureTextEntry);

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.inputBox}>
        {leftElement ? <View style={styles.left}>{leftElement}</View> : null}

        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={hidden}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
        />

        {secureTextEntry ? (
          <TouchableOpacity onPress={() => setHidden(!hidden)} hitSlop={10}>
            <Text style={styles.icon}>{hidden ? '🙈' : '👁️'}</Text>
          </TouchableOpacity>
        ) : rightIcon ? (
          <Text style={styles.icon}>{rightIcon}</Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    color: '#6C7278',
    marginBottom: 6,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderWidth: 1,
    borderColor: '#EDF1F3',
    borderRadius: 10,
    paddingHorizontal: 14,
    backgroundColor: '#FFFFFF',
    shadowColor: '#E4E5E7',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.6,
    shadowRadius: 2,
    elevation: 1,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 10,
    marginRight: 10,
    borderRightWidth: 1,
    borderRightColor: '#EDF1F3',
    height: '60%',
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#1A1C1E',
    fontWeight: '500',
  },
  icon: {
    fontSize: 16,
    color: '#ACB5BB',
    marginLeft: 8,
  },
});
