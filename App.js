import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Simple components for testing
const Header = () => (
  <View style={styles.header}>
    <Text style={styles.headerTitle}>EliteTutors</Text>
    <View style={styles.headerButtons}>
      <TouchableOpacity style={styles.loginBtn}>
        <Text style={styles.loginBtnText}>تسجيل الدخول</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.registerBtn}>
        <Text style={styles.registerBtnText}>التسجيل</Text>
      </TouchableOpacity>
    </View>
  </View>
);

const Hero = () => (
  <View style={styles.hero}>
    <Text style={styles.heroTitle}>ابحث عن أفضل المدرسين</Text>
    <Text style={styles.heroSubtitle}>
      تواصل مع مدرسين مؤهلين في الكويت ومصر والسعودية والإمارات
    </Text>
    <TouchableOpacity style={styles.heroButton}>
      <Text style={styles.heroButtonText}>تصفح المدرسين الآن</Text>
    </TouchableOpacity>
  </View>
);

const QuickBrowse = () => {
  const levels = ['رياض الأطفال', 'ابتدائي', 'متوسط', 'ثانوي'];
  const countries = [
    { name: 'الكويت', flag: '🇰🇼' },
    { name: 'مصر', flag: '🇪🇬' },
    { name: 'السعودية', flag: '🇸🇦' },
    { name: 'الإمارات', flag: '🇦🇪' },
  ];

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>تصفح سريع</Text>
      
      <Text style={styles.subsectionTitle}>حسب المستوى التعليمي</Text>
      <View style={styles.grid}>
        {levels.map((level, index) => (
          <TouchableOpacity key={index} style={styles.card}>
            <Text style={styles.cardIcon}>📚</Text>
            <Text style={styles.cardText}>{level}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.subsectionTitle}>حسب البلد</Text>
      <View style={styles.grid}>
        {countries.map((country, index) => (
          <TouchableOpacity key={index} style={styles.card}>
            <Text style={styles.cardIcon}>{country.flag}</Text>
            <Text style={styles.cardText}>{country.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const FeaturedTutors = () => {
  const tutors = [
    { name: 'د. أحمد حسن', subject: 'رياضيات', rating: 4.9, country: '🇪🇬' },
    { name: 'أ. فاطمة الزهراء', subject: 'عربي', rating: 4.8, country: '🇰🇼' },
    { name: 'د. محمد الراشد', subject: 'فيزياء', rating: 4.9, country: '🇸🇦' },
    { name: 'أ. عائشة رحمان', subject: 'إنجليزي', rating: 4.7, country: '🇦🇪' },
  ];

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>مدرسون مميزون</Text>
      <View style={styles.tutorsGrid}>
        {tutors.map((tutor, index) => (
          <View key={index} style={styles.tutorCard}>
            <View style={styles.tutorAvatar}>
              <Text style={styles.tutorAvatarText}>{tutor.name.charAt(0)}</Text>
            </View>
            <Text style={styles.tutorName}>{tutor.name}</Text>
            <Text style={styles.tutorSubject}>{tutor.subject}</Text>
            <View style={styles.tutorRating}>
              <Text style={styles.star}>⭐</Text>
              <Text style={styles.ratingText}>{tutor.rating}</Text>
              <Text style={styles.countryFlag}>{tutor.country}</Text>
            </View>
            <TouchableOpacity style={styles.viewProfileBtn}>
              <Text style={styles.viewProfileBtnText}>عرض الملف الشخصي</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );
};

const Footer = () => (
  <View style={styles.footer}>
    <Text style={styles.footerText}>© 2024 EliteTutors. جميع الحقوق محفوظة.</Text>
  </View>
);

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Header />
        <Hero />
        <QuickBrowse />
        <FeaturedTutors />
        <Footer />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  loginBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#3B82F6',
  },
  loginBtnText: {
    color: '#3B82F6',
    fontWeight: '600',
  },
  registerBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    backgroundColor: '#3B82F6',
  },
  registerBtnText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  hero: {
    backgroundColor: '#3B82F6',
    paddingVertical: 60,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 16,
  },
  heroSubtitle: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
  },
  heroButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
  },
  heroButtonText: {
    color: '#3B82F6',
    fontSize: 18,
    fontWeight: 'bold',
  },
  section: {
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 32,
  },
  subsectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#374151',
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    gap: 15,
  },
  card: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    width: '45%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  cardText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    textAlign: 'center',
  },
  tutorsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    gap: 15,
  },
  tutorCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    width: '45%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tutorAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#3B82F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  tutorAvatarText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  tutorName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
    textAlign: 'center',
  },
  tutorSubject: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  tutorRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 4,
  },
  star: {
    fontSize: 16,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  countryFlag: {
    fontSize: 16,
    marginLeft: 8,
  },
  viewProfileBtn: {
    backgroundColor: '#3B82F6',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    width: '100%',
    alignItems: 'center',
  },
  viewProfileBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  footer: {
    backgroundColor: '#F3F4F6',
    paddingVertical: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#6B7280',
  },
});

