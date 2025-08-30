import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons'; // Using Expo vector icons

const Checkbox = ({ id, label, value, onValueChange, style, labelStyle, ...props }) => {
  const [checked, setChecked] = useState(value);

  const handlePress = () => {
    const newValue = !checked;
    setChecked(newValue);
    if (onValueChange) {
      onValueChange(newValue);
    }
  };

  return (
    <TouchableOpacity style={[styles.container, style]} onPress={handlePress} activeOpacity={0.8} {...props}>
      <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
        {checked && <MaterialCommunityIcons name="check" size={16} color="white" />}
      </View>
      {label && (
        <Text style={[styles.label, labelStyle]}>{label}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#D1D5DB', // Equivalent to border-gray-300
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  checkboxChecked: {
    backgroundColor: '#3B82F6', // Equivalent to text-primary
    borderColor: '#3B82F6',
  },
  label: {
    marginLeft: 8,
    fontSize: 14, // Equivalent to text-sm
    color: '#1F2937', // Equivalent to text-gray-900
  },
});

export { Checkbox };


