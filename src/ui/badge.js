import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Badge = ({ children, style, textStyle, ...props }) => {
  return (
    <View style={[styles.badge, style]} {...props}>
      <Text style={[styles.badgeText, textStyle]}>{children}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 4, // Equivalent to rounded-md
    backgroundColor: '#EFF6FF', // Equivalent to bg-blue-50
    paddingHorizontal: 8,
    paddingVertical: 4,
    // ring-1 ring-inset ring-blue-700/10 - needs custom implementation if exact visual is required
  },
  badgeText: {
    fontSize: 12, // Equivalent to text-xs
    fontWeight: '500', // Equivalent to font-medium
    color: '#1D4ED8', // Equivalent to text-blue-700
  },
});

export { Badge };


