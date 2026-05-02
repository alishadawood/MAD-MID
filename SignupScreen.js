import React, { useState, useContext } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ImageBackground, Alert, StatusBar, ScrollView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GlobalStyles } from '../styles/GlobalStyles';
import { AppContext } from '../context/AppContext';

export default function SignupScreen({ navigation }) {
  const [name, setName] = useState('');
  const [sapId, setSapId] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const { loginUser } = useContext(AppContext);

  const validateEmail = (email) => {
    if (!email || email.trim() === '') return 'Email is required';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return 'Please enter a valid email address';
    if (!email.endsWith('@students.riphah.edu.pk')) {
      return 'Email must end with @students.riphah.edu.pk';
    }
    return null;
  };

  const handleSignup = async () => {
    if (!name || name.trim() === '') {
      Alert.alert('Error', 'Please enter your full name');
      return;
    }
    if (!sapId || sapId.trim() === '') {
      Alert.alert('Error', 'Please enter your SAP ID');
      return;
    }
    
    const emailError = validateEmail(email);
    if (emailError) {
      Alert.alert('Error', emailError);
      return;
    }
    
    if (!password || password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }
    
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    const existingUser = await AsyncStorage.getItem(`user_${email}`);
    if (existingUser) {
      Alert.alert('Error', 'Account already exists. Please login.');
      return;
    }

    // ✅ DEFAULT COURSES REMOVED - Empty array
    const emptyCourses = [];

    const newUser = {
      name, email, password, sapId,
      enrolledCoursesCount: 0, 
      totalCredits: 0,
      semester: '5th',
      gpa: '3.5',
      cgpa: '3.2',
      profilePic: 'https://randomuser.me/api/portraits/women/68.jpg',
      courses: emptyCourses  // ← Empty array (0 courses)
    };

    await AsyncStorage.setItem(`user_${email}`, JSON.stringify(newUser));
    await loginUser(newUser);
    navigation.replace('MainApp');
  };

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1' }}
      style={{ flex: 1 }}
    >
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={[GlobalStyles.container, { justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.85)' }]}>
          
          <Text style={{ fontSize: 36, fontWeight: 'bold', color: '#1E88E5', textAlign: 'center', marginBottom: 5 }}>
            RIPHAH
          </Text>
          <Text style={{ fontSize: 14, color: '#fff', textAlign: 'center', marginBottom: 30, letterSpacing: 2 }}>
            INTERNATIONAL UNIVERSITY
          </Text>

          <Text style={{ fontSize: 22, fontWeight: 'bold', color: '#1E88E5', textAlign: 'center', marginBottom: 30 }}>
            Create Account
          </Text>

          {/* Full Name */}
          <View style={{ marginBottom: 15 }}>
            <Text style={{ color: '#fff', marginBottom: 8, fontSize: 14 }}>Full Name</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 8, paddingHorizontal: 15 }}>
              <Ionicons name="person-outline" size={20} color="#1E88E5" />
              <TextInput
                placeholder="Enter your full name"
                style={{ flex: 1, padding: 15 }}
                value={name}
                onChangeText={setName}
              />
            </View>
          </View>

          {/* SAP ID */}
          <View style={{ marginBottom: 15 }}>
            <Text style={{ color: '#fff', marginBottom: 8, fontSize: 14 }}>SAP ID</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 8, paddingHorizontal: 15 }}>
              <Ionicons name="card-outline" size={20} color="#1E88E5" />
              <TextInput
                placeholder="Enter your SAP ID"
                style={{ flex: 1, padding: 15 }}
                value={sapId}
                onChangeText={setSapId}
                keyboardType="numeric"
              />
            </View>
          </View>

          {/* Email */}
          <View style={{ marginBottom: 15 }}>
            <Text style={{ color: '#fff', marginBottom: 8, fontSize: 14 }}>Email</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 8, paddingHorizontal: 15 }}>
              <Ionicons name="mail-outline" size={20} color="#1E88E5" />
              <TextInput
                placeholder="Enter your email "
                style={{ flex: 1, padding: 15 }}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          {/* Password */}
          <View style={{ marginBottom: 15 }}>
            <Text style={{ color: '#fff', marginBottom: 8, fontSize: 14 }}>Password</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 8, paddingHorizontal: 15 }}>
              <Ionicons name="lock-closed-outline" size={20} color="#1E88E5" />
              <TextInput
                placeholder="Create a password"
                style={{ flex: 1, padding: 15 }}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>
          </View>

          {/* Confirm Password */}
          <View style={{ marginBottom: 25 }}>
            <Text style={{ color: '#fff', marginBottom: 8, fontSize: 14 }}>Confirm Password</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 8, paddingHorizontal: 15 }}>
              <Ionicons name="lock-closed-outline" size={20} color="#1E88E5" />
              <TextInput
                placeholder="Confirm your password"
                style={{ flex: 1, padding: 15 }}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
              />
            </View>
          </View>

          {/* Sign Up Button */}
          <TouchableOpacity style={GlobalStyles.button} onPress={handleSignup}>
            <Text style={GlobalStyles.buttonText}>Sign Up</Text>
          </TouchableOpacity>

          {/* Login Link */}
          <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 20 }}>
            <Text style={{ color: '#1E88E5', textAlign: 'center', fontSize: 14 }}>
              Already have an account? Log in
            </Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </ImageBackground>
  );
}