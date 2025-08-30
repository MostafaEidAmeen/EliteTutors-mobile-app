import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import Header from '../Header';
import Hero from '../Hero';
import QuickBrowse from '../QuickBrowse';
import FeaturedTutors from '../FeaturedTutors';
import Testimonials from '../Testimonials';

const HomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Header navigation={navigation} />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Hero navigation={navigation} />
        <QuickBrowse navigation={navigation} />
        <FeaturedTutors navigation={navigation} />
        <Testimonials />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
});

export default HomeScreen;

