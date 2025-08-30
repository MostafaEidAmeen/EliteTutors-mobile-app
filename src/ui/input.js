import React from 'react';
import { TextInput, StyleSheet } from 'react-native';

const Input = ({ style, ...props }) => {
  return (
    <TextInput style={[styles.input, style]} {...props} />
  );
};

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB', // Equivalent to border-gray-300
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 5,
    fontSize: 16,
  },
});

export { Input };


