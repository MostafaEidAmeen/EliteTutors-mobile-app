import React from 'react';
import { View, Image, StyleSheet, Text } from 'react-native';

const Avatar = ({ src, alt, fallback, style }) => {
  return (
    <View style={[styles.avatar, style]}>
      {src ? (
        <Image source={{ uri: src }} style={styles.image} accessibilityLabel={alt} />
      ) : (
        <View style={styles.fallbackContainer}>
          <Text style={styles.fallbackText}>{fallback}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#E0E0E0', // Light gray background for fallback
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  fallbackContainer: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackText: {
    color: '#757575',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export { Avatar };


