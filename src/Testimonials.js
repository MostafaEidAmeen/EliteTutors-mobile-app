import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
// import { Star, Quote } from 'lucide-react-native'; // Need RN equivalent icons

const Testimonials = () => {
  const testimonials = [
    // Example testimonials - replace with actual data from API
    {
      id: 1,
      name: 'Ahmed',
      country: 'Egypt',
      flag: '🇪🇬',
      subject: 'Mathematics',
      rating: 5,
      text: 'EliteTutors helped me improve my math grades significantly. The tutor was very patient and knowledgeable.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    },
    {
      id: 2,
      name: 'Fatima',
      country: 'Kuwait',
      flag: '🇰🇼',
      subject: 'Arabic Literature',
      rating: 4,
      text: 'I loved the personalized approach. My Arabic skills have never been better!',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    },
  ];

  return (
    <View style={styles.sectionContainer}>
      <View style={styles.textCenter}>
        <Text style={styles.sectionTitle}>
          What Our Students Say
        </Text>
        <Text style={styles.sectionSubtitle}>
          Hear from students who have transformed their learning experience with EliteTutors
        </Text>
      </View>

      <View style={styles.gridContainer}>
        {testimonials.map((testimonial) => (
          <View key={testimonial.id} style={styles.card}>
            {/* Quote Icon */}
            <View style={styles.quoteIconContainer}>
              {/* <Quote style={styles.quoteIcon} /> */}
              <Text style={styles.quoteIconText}>“</Text>
            </View>

            {/* Rating */}
            <View style={styles.ratingContainer}>
              {[...Array(testimonial.rating)].map((_, index) => (
                // <Star key={index} style={styles.starIcon} />
                <Text key={index} style={styles.starIcon}>⭐</Text>
              ))}
            </View>

            {/* Testimonial Text */}
            <Text style={styles.testimonialText}>
              "{testimonial.text}"
            </Text>

            {/* Student Info */}
            <View style={styles.studentInfoContainer}>
              <Image
                source={{ uri: testimonial.image }}
                style={styles.studentImage}
              />
              <View>
                <Text style={styles.studentName}>
                  {testimonial.name}
                </Text>
                <View style={styles.studentLocation}>
                  <Text style={styles.studentFlag}>{testimonial.flag}</Text>
                  <Text style={styles.studentCountry}>{testimonial.country}</Text>
                </View>
                <Text style={styles.studentSubject}>{testimonial.subject}</Text>
              </View>
            </View>
          </View>
        ))}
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
    width: '48%', // Adjust for 2 columns
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 1,
  },
  quoteIconContainer: {
    marginBottom: 15,
  },
  quoteIconText: {
    fontSize: 40,
    color: 'rgba(59, 130, 246, 0.2)', // primary/20
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  starIcon: {
    fontSize: 18,
    color: '#FBBF24', // yellow-400
    marginRight: 2,
  },
  testimonialText: {
    color: '#666',
    marginBottom: 15,
    fontSize: 14,
    lineHeight: 20,
  },
  studentInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  studentImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
    resizeMode: 'cover',
  },
  studentName: {
    fontWeight: 'bold',
    color: '#333',
    fontSize: 14,
  },
  studentLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    fontSize: 12,
    color: '#666',
  },
  studentFlag: {
    marginRight: 5,
  },
  studentCountry: {
    fontSize: 12,
    color: '#666',
  },
  studentSubject: {
    fontSize: 12,
    color: '#3B82F6', // primary
  },
});

export default Testimonials;


