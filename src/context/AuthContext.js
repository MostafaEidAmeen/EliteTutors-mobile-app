import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ApiService from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userType, setUserType] = useState(null);

  // Load stored auth data on app start
  useEffect(() => {
    loadStoredAuth();
  }, []);

  const loadStoredAuth = async () => {
    try {
      const storedToken = await AsyncStorage.getItem('authToken');
      const storedUser = await AsyncStorage.getItem('user');
      const storedUserType = await AsyncStorage.getItem('userType');

      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
        setUserType(storedUserType);
      }
    } catch (error) {
      console.error('Error loading stored auth:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials) => {
    try {
      setLoading(true);
      const response = await ApiService.login(credentials);
      
      const { token: authToken, user: userData, user_type } = response;
      
      // Store auth data
      await AsyncStorage.setItem('authToken', authToken);
      await AsyncStorage.setItem('user', JSON.stringify(userData));
      await AsyncStorage.setItem('userType', user_type);
      
      // Update state
      setToken(authToken);
      setUser(userData);
      setUserType(user_type);
      
      return response;
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const registerStudent = async (studentData) => {
    try {
      setLoading(true);
      const response = await ApiService.registerStudent(studentData);
      
      const { token: authToken, user: userData } = response;
      
      // Store auth data
      await AsyncStorage.setItem('authToken', authToken);
      await AsyncStorage.setItem('user', JSON.stringify(userData));
      await AsyncStorage.setItem('userType', 'student');
      
      // Update state
      setToken(authToken);
      setUser(userData);
      setUserType('student');
      
      return response;
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const registerTeacher = async (teacherData) => {
    try {
      setLoading(true);
      const response = await ApiService.registerTeacher(teacherData);
      
      const { token: authToken, user: userData } = response;
      
      // Store auth data
      await AsyncStorage.setItem('authToken', authToken);
      await AsyncStorage.setItem('user', JSON.stringify(userData));
      await AsyncStorage.setItem('userType', 'teacher');
      
      // Update state
      setToken(authToken);
      setUser(userData);
      setUserType('teacher');
      
      return response;
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      // Clear stored auth data
      await AsyncStorage.removeItem('authToken');
      await AsyncStorage.removeItem('user');
      await AsyncStorage.removeItem('userType');
      
      // Clear state
      setToken(null);
      setUser(null);
      setUserType(null);
    } catch (error) {
      console.error('Error during logout:', error);
    }
  };

  const updateProfile = async (profileData) => {
    try {
      setLoading(true);
      const response = await ApiService.updateProfile(token, profileData);
      
      // Update user data
      const updatedUser = { ...user, ...response.user };
      setUser(updatedUser);
      await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
      
      return response;
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const refreshProfile = async () => {
    try {
      if (!token) return;
      
      const response = await ApiService.getProfile(token);
      setUser(response.user);
      await AsyncStorage.setItem('user', JSON.stringify(response.user));
      
      return response;
    } catch (error) {
      console.error('Error refreshing profile:', error);
      throw error;
    }
  };

  const value = {
    user,
    token,
    userType,
    loading,
    login,
    logout,
    registerStudent,
    registerTeacher,
    updateProfile,
    refreshProfile,
    isAuthenticated: !!token,
    isStudent: userType === 'student',
    isTeacher: userType === 'teacher',
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

