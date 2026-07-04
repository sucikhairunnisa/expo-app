import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

/**
 * CustomInput Component
 * A premium styled text input with icon, label, and password show/hide functionality.
 */
const CustomInput = ({
  label,
  iconName,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  isPassword = false,
  ...props
}) => {
  const [isSecure, setIsSecure] = useState(secureTextEntry);
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      {/* Label Text */}
      {label && <Text style={styles.label}>{label}</Text>}

      {/* Input Box Wrapper */}
      <View
        style={[
          styles.inputContainer,
          isFocused && styles.inputFocused, // Change border color on focus
        ]}
      >
        {/* Left Icon */}
        {iconName && (
          <Ionicons
            name={iconName}
            size={20}
            color="#C89B6D"
            style={styles.leftIcon}
          />
        )}

        {/* TextInput */}
        <TextInput
          key={isPassword ? (isSecure ? 'password-hidden' : 'password-visible') : 'text-input'}
          style={styles.textInput}
          placeholder={placeholder}
          placeholderTextColor="#A5968A"
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={isPassword ? isSecure : false}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          autoCapitalize="none"
          autoCorrect={false}
          {...props}
        />

        {/* Password Show/Hide Toggle Button */}
        {isPassword && (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => setIsSecure(!isSecure)}
            style={styles.eyeIconContainer}
          >
            <Ionicons
              name={isSecure ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color="#7A6A5F"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default CustomInput;

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
    width: '100%',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7A6A5F', // Text sekunder
    marginBottom: 6,
    paddingLeft: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    backgroundColor: '#FFFBF7', // Very light cream background for text field
    borderWidth: 1.5,
    borderColor: '#E8D8C9', // Border
    borderRadius: 16,
    paddingHorizontal: 16,
  },
  inputFocused: {
    borderColor: '#C89B6D', // Primary color border on focus
    backgroundColor: '#FFFFFF',
    shadowColor: '#C89B6D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  leftIcon: {
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    height: '100%',
    color: '#3D2F2F', // Text utama
    fontSize: 15,
  },
  eyeIconContainer: {
    padding: 4,
  },
});
