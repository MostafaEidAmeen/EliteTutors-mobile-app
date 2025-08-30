import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Placeholder components for now
const Header = () => <View style={styles.component}><Text>Header</Text></View>;
const Hero = () => <View style={styles.component}><Text>Hero</Text></View>;
const QuickBrowse = () => <View style={styles.component}><Text>QuickBrowse</Text></View>;
const FeaturedTutors = () => <View style={styles.component}><Text>FeaturedTutors</Text></View>;
const Testimonials = () => <View style={styles.component}><Text>Testimonials</Text></View>;
const Footer = () => <View style={styles.component}><Text>Footer</Text></View>;
const TutorsPage = () => <View style={styles.component}><Text>TutorsPage</Text></View>;
const TutorProfile = () => <View style={styles.component}><Text>TutorProfile</Text></View>;
const RegistrationPage = () => <View style={styles.component}><Text>RegistrationPage</Text></View>;
const AdminManagersPage = () => <View style={styles.component}><Text>AdminManagersPage</Text></View>;

function HomePage() {
  return (
    <View>
      <Hero />
      <QuickBrowse />
      <FeaturedTutors />
      <Testimonials />
    </View>
  );
}

function App() {
  return (
    <View style={styles.container}>
      <Header />
      <HomePage />
      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  component: {
    padding: 20,
    margin: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 5,
  },
});

export default App;


