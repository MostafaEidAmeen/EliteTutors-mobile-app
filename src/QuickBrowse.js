import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// import { GraduationCap, Users, BookOpen, Award } from 'lucide-react-native'; // Need RN equivalent icons

const QuickBrowse = () => {
  const educationLevels = [
    { name: 'Kindergarten', icon: '📚', color: '#FFD700' }, // Placeholder icon and color
    { name: 'Elementary', icon: '🎓', color: '#4CAF50' },
    { name: 'Middle School', icon: '👥', color: '#2196F3' },
    { name: 'High School', icon: '🏆', color: '#9C27B0' },
  ];

  const countries = [
    { name: 'Kuwait', flag: '🇰🇼' },
    { name: 'Egypt', flag: '🇪🇬' },
    { name: 'Saudi Arabia', flag: '🇸🇦' },
    { name: 'UAE', flag: '🇦🇪' },
  ];

  return (
    <View style={styles.sectionContainer}>
      <View style={styles.textCenter}>
        <Text style={styles.sectionTitle}>
          Quick Browse
        </Text>
        <Text style={styles.sectionSubtitle}>
          Find tutors by educational level or browse by country to discover local expertise
        </Text>
      </View>

      {/* Education Levels */}
      <View style={styles.subsectionContainer}>
        <Text style={styles.subsectionTitle}>
          Browse by Educational Level
        </Text>
        <View style={styles.gridContainer}>
          {educationLevels.map((level, index) => {
            // const IconComponent = level.icon; // For actual icon component
            return (
              <TouchableOpacity key={index} style={styles.card}>
                <View style={[styles.iconCircle, { backgroundColor: level.color }]}>
                  <Text style={styles.iconText}>{level.icon}</Text>
                </View>
                <Text style={styles.cardTitle}>{level.name}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Countries */}
      <View>
        <Text style={styles.subsectionTitle}>
          Browse by Country
        </Text>
        <View style={styles.gridContainer}>
          {countries.map((country, index) => (
            <TouchableOpacity key={index} style={styles.card}>
              <Text style={styles.flagText}>{country.flag}</Text>
              <Text style={styles.cardTitle}>{country.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* View All Button */}
      <View style={styles.viewAllButtonContainer}>
        <TouchableOpacity style={styles.viewAllButton}>
          <Text style={styles.viewAllButtonText}>
            View All Tutors
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  sectionContainer: {
    paddingVertical: 30,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
  },
  textCenter: {
    alignItems: 'center',
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  sectionSubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    maxWidth: 400,
  },
  subsectionContainer: {
    marginBottom: 30,
  },
  subsectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    gap: 10,
  },
  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    justifyContent: 'center',
    width: '48%', // Adjust for 2 columns, or '23%' for 4 columns
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 1,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  iconText: {
    fontSize: 30,
    color: '#fff',
  },
  flagText: {
    fontSize: 30,
    marginBottom: 10,
  },
  cardTitle: {
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  viewAllButtonContainer: {
    alignItems: 'center',
    marginTop: 30,
  },
  viewAllButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
  viewAllButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default QuickBrowse;


