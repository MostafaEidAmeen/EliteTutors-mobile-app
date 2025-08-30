import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
// import { Search, Menu, X } from 'lucide-react-native'; // Will need to find RN equivalent or custom icons
// import { Button } from './ui/button'; // Will need to create RN Button component
// import { Input } from './ui/input'; // Will need to create RN Input component
// import logo from './assets/logo.png'; // Ensure this path is correct for RN

const Header = () => {
  // const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <View style={styles.header}>
      <View style={styles.container}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          {/* <Image source={logo} style={styles.logo} /> */}
          <Text style={styles.logoText}>EliteTutors</Text>
        </View>

        {/* Desktop Navigation - Not applicable for mobile, will be replaced by drawer/stack navigator */}
        {/* Auth Buttons */}
        <View style={styles.authButtons}>
          <TouchableOpacity style={styles.loginButton}>
            <Text style={styles.loginButtonText}>Login</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.registerButton}>
            <Text style={styles.registerButtonText}>Register</Text>
          </TouchableOpacity>
        </View>

        {/* Mobile menu button - Will be handled by navigation library */}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
    paddingVertical: 10,
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  logoContainer: {
    // flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    height: 40,
    width: 120, // Adjust as needed
    resizeMode: 'contain',
  },
  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  authButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  loginButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 5,
    borderColor: '#3B82F6',
    borderWidth: 1,
  },
  loginButtonText: {
    color: '#3B82F6',
    fontWeight: '600',
  },
  registerButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 5,
    backgroundColor: '#3B82F6',
  },
  registerButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default Header;


