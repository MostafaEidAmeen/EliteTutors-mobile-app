import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// import { Search, ArrowRight } from 'lucide-react-native'; // Need RN equivalent icons

const Hero = () => {
  return (
    <View style={styles.heroContainer}>
      <View style={styles.contentContainer}>
        <Text style={styles.title}>
          Find the Best Tutors for You
        </Text>
        <Text style={styles.subtitle}>
          Connect with qualified tutors across Kuwait, Egypt, Saudi Arabia, and UAE.
          Get personalized learning experiences tailored to your educational needs.
        </Text>

        {/* Search Bar - Placeholder for now */}
        <View style={styles.searchBarContainer}>
          <View style={styles.searchInputWrapper}>
            {/* <Search style={styles.searchIcon} /> */}
            <Text style={styles.searchInputPlaceholder}>Search for subjects...</Text>
          </View>
          <TouchableOpacity style={styles.searchButton}>
            {/* <Search style={styles.searchButtonIcon} /> */}
            <Text style={styles.searchButtonText}>Search</Text>
          </TouchableOpacity>
        </View>

        {/* CTA Button */}
        <TouchableOpacity style={styles.ctaButton}>
          <Text style={styles.ctaButtonText}>Browse Teachers Now</Text>
          {/* <ArrowRight style={styles.ctaButtonIcon} /> */}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  heroContainer: {
    backgroundColor: '#3B82F6', // Example background color, replace with actual gradient if possible
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  contentContainer: {
    maxWidth: 700,
    alignSelf: 'center',
    alignItems: 'center',
    textAlign: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 30,
    textAlign: 'center',
  },
  searchBarContainer: {
    flexDirection: 'row',
    gap: 10,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 8,
    padding: 10,
    marginBottom: 30,
    width: '100%',
  },
  searchInputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  searchIcon: {
    color: 'rgba(255,255,255,0.7)',
    marginRight: 10,
  },
  searchInputPlaceholder: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 16,
  },
  searchButton: {
    backgroundColor: '#F59E0B',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchButtonIcon: {
    color: '#fff',
    marginRight: 5,
  },
  searchButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  ctaButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  ctaButtonText: {
    color: '#3B82F6',
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 5,
  },
  ctaButtonIcon: {
    color: '#3B82F6',
  },
});

export default Hero;


