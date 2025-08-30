import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
// import { Star, MapPin, Clock, MessageCircle } from 'lucide-react-native'; // Need RN equivalent icons

const FeaturedTutors = () => {
  const tutors = [
    {
      id: 1,
      name: 'Dr. Ahmed Hassan',
      country: 'Egypt',
      flag: '🇪🇬',
      subject: 'Mathematics',
      level: 'High School',
      gender: 'Male',
      rating: 4.9,
      reviews: 127,
      experience: '8 years',
      price: 25,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      specialties: ['Algebra', 'Calculus', 'Statistics'],
      available: true,
      bio: 'Experienced mathematics teacher with PhD in Applied Mathematics.'
    },
    {
      id: 2,
      name: 'Prof. Fatima Al-Zahra',
      country: 'Kuwait',
      flag: '🇰🇼',
      subject: 'Arabic Literature',
      level: 'Middle School',
      gender: 'Female',
      rating: 4.8,
      reviews: 89,
      experience: '12 years',
      price: 30,
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      specialties: ['Classical Arabic', 'Poetry', 'Grammar'],
      available: true,
      bio: 'Professor of Arabic Literature with extensive experience in classical texts.'
    },
    {
      id: 3,
      name: 'Dr. Mohammed Al-Rashid',
      country: 'Saudi Arabia',
      flag: '🇸🇦',
      subject: 'Physics',
      level: 'High School',
      gender: 'Male',
      rating: 4.9,
      reviews: 156,
      experience: '10 years',
      price: 35,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      specialties: ['Quantum Physics', 'Mechanics', 'Thermodynamics'],
      available: false,
      bio: 'Physics researcher and educator specializing in advanced physics concepts.'
    },
    {
      id: 4,
      name: 'Ms. Aisha Rahman',
      country: 'UAE',
      flag: '🇦🇪',
      subject: 'English',
      level: 'Elementary',
      gender: 'Female',
      rating: 4.7,
      reviews: 203,
      experience: '6 years',
      price: 28,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      specialties: ['IELTS', 'Business English', 'Literature'],
      available: true,
      bio: 'Certified English teacher with expertise in international examinations.'
    },
    {
      id: 5,
      name: 'Dr. Sarah Al-Mahmoud',
      country: 'Kuwait',
      flag: '🇰🇼',
      subject: 'Chemistry',
      level: 'High School',
      gender: 'Female',
      rating: 4.6,
      reviews: 94,
      experience: '7 years',
      price: 32,
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
      specialties: ['Organic Chemistry', 'Inorganic Chemistry', 'Lab Work'],
      available: true,
      bio: 'Chemistry PhD with hands-on laboratory experience and research background.'
    },
    {
      id: 6,
      name: 'Prof. Omar Hassan',
      country: 'Egypt',
      flag: '🇪🇬',
      subject: 'Biology',
      level: 'Middle School',
      gender: 'Male',
      rating: 4.8,
      reviews: 112,
      experience: '9 years',
      price: 26,
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=150&h=150&fit=crop&crop=face',
      specialties: ['Cell Biology', 'Genetics', 'Ecology'],
      available: true,
      bio: 'Biology professor with research experience in molecular biology and genetics.'
    }
  ];

  return (
    <View style={styles.sectionContainer}>
      <View style={styles.textCenter}>
        <Text style={styles.sectionTitle}>
          Featured Tutors
        </Text>
        <View style={styles.gridContainer}>
          {tutors.map((tutor) => (
            <View key={tutor.id} style={styles.card}>
              <View style={styles.imageContainer}>
                <Image
                  source={{ uri: tutor.image }}
                  style={styles.tutorImage}
                />
                <View style={[styles.statusIndicator, {
                  backgroundColor: tutor.available ? '#22C55E' : '#9CA3AF'
                }]}></View>
              </View>
              <Text style={styles.tutorName}>
                {tutor.name}
              </Text>
              <Text style={styles.tutorSubjectLevel}>
                {tutor.subject} - {tutor.level}
              </Text>
              <View style={styles.ratingContainer}>
                {/* <Star style={styles.starIcon} /> */}
                <Text style={styles.ratingText}>{tutor.rating}</Text>
                <Text style={styles.reviewsText}>({tutor.reviews} reviews)</Text>
              </View>
              <View style={styles.specialtiesContainer}>
                {tutor.specialties.map((specialty, index) => (
                  <View key={index} style={styles.badge}>
                    <Text style={styles.badgeText}>
                      {specialty}
                    </Text>
                  </View>
                ))}
              </View>
              <TouchableOpacity style={styles.viewProfileButton}>
                <Text style={styles.viewProfileButtonText}>
                  View Profile
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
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
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    gap: 15,
  },
  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    width: '48%', // Adjust for 2 columns
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 1,
  },
  imageContainer: {
    position: 'relative',
    marginBottom: 15,
  },
  tutorImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: '#3B82F6',
    resizeMode: 'cover',
  },
  statusIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 15,
    height: 15,
    borderRadius: 7.5,
    borderWidth: 1,
    borderColor: '#fff',
  },
  tutorName: {
    fontWeight: 'bold',
    fontSize: 18,
    color: '#333',
    marginBottom: 5,
  },
  tutorSubjectLevel: {
    color: '#666',
    fontSize: 13,
    marginBottom: 10,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  starIcon: {
    color: '#FBBF24',
    marginRight: 5,
  },
  ratingText: {
    fontWeight: 'bold',
    color: '#333',
  },
  reviewsText: {
    color: '#666',
    fontSize: 12,
    marginLeft: 5,
  },
  specialtiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 5,
    marginBottom: 15,
  },
  badge: {
    backgroundColor: '#E5E7EB',
    borderRadius: 5,
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  badgeText: {
    fontSize: 12,
    color: '#333',
  },
  viewProfileButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  viewProfileButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default FeaturedTutors;


