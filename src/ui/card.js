import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Card = ({ children, style, ...props }) => {
  return (
    <View style={[styles.card, style]} {...props}>
      {children}
    </View>
  );
};

const CardContent = ({ children, style, ...props }) => {
  return (
    <View style={[styles.cardContent, style]} {...props}>
      {children}
    </View>
  );
};

const CardHeader = ({ children, style, ...props }) => {
  return (
    <View style={[styles.cardHeader, style]} {...props}>
      {children}
    </View>
  );
};

const CardTitle = ({ children, style, ...props }) => {
  return (
    <Text style={[styles.cardTitle, style]} {...props}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, // For Android shadow
    padding: 16,
  },
  cardContent: {
    paddingTop: 0,
  },
  cardHeader: {
    flexDirection: 'column',
    marginBottom: 8, // space-y-1.5 is approx 6px, so 8px is a good start
  },
  cardTitle: {
    fontSize: 24, // text-2xl
    fontWeight: '600', // font-semibold
    lineHeight: 28, // leading-none
    letterSpacing: -0.5, // tracking-tight
  },
});

export { Card, CardContent, CardHeader, CardTitle };


