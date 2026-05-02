import React, { useState, useContext } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ImageBackground, Alert, StatusBar, ScrollView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GlobalStyles } from '../styles/GlobalStyles';
import { AppContext } from '../context/AppContext';

export default function AuthScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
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

  const validatePassword = (password) => {
    if (!password || password.trim() === '') return 'Password is required';
    if (password.length < 6) return 'Password must be at least 6 characters';
    return null;
  };

  const handleLogin = async () => {
    const emailError = validateEmail(email);
    if (emailError) {
      Alert.alert('Validation Error', emailError);
      return;
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
      Alert.alert('Validation Error', passwordError);
      return;
    }

    const storedUser = await AsyncStorage.getItem(`user_${email}`);
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      if (userData.password === password) {
        if (rememberMe) {
          await AsyncStorage.setItem('rememberedUser', email);
        }
        await loginUser(userData);
        navigation.replace('MainApp');
      } else {
        Alert.alert('Error', 'Invalid password');
      }
    } else {
      Alert.alert('Error', 'No account found. Please sign up first.');
    }
  };

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1' }}
      style={{ flex: 1 }}
    >
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={[GlobalStyles.container, { justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.7)' }]}>
          
          <Text style={{ fontSize: 36, fontWeight: 'bold', color: '#1E88E5', textAlign: 'center', marginBottom: 5 }}>
            RIPHAH
          </Text>
          <Text style={{ fontSize: 14, color: '#fff', textAlign: 'center', marginBottom: 40, letterSpacing: 2 }}>
            INTERNATIONAL UNIVERSITY
          </Text>

          <View style={{ marginBottom: 20 }}>
            <Text style={{ color: '#fff', marginBottom: 8, fontSize: 14 }}>SAP ID / Email</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 8, paddingHorizontal: 15 }}>
              <Ionicons name="person-outline" size={20} color="#1E88E5" />
              <TextInput
                placeholder="Enter your SAP ID or Email"
                style={{ flex: 1, padding: 15 }}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          <View style={{ marginBottom: 15 }}>
            <Text style={{ color: '#fff', marginBottom: 8, fontSize: 14 }}>Password</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 8, paddingHorizontal: 15 }}>
              <Ionicons name="lock-closed-outline" size={20} color="#1E88E5" />
              <TextInput
                placeholder="Enter your password"
                style={{ flex: 1, padding: 15 }}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>
          </View>

          <TouchableOpacity 
            onPress={() => setRememberMe(!rememberMe)}
            style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 25 }}
          >
            <View style={{ 
              width: 20, height: 20, borderWidth: 1, borderColor: '#fff', borderRadius: 3, 
              backgroundColor: rememberMe ? '#1E88E5' : 'transparent',
              justifyContent: 'center', alignItems: 'center'
            }}>
              {rememberMe && <Ionicons name="checkmark" size={14} color="#fff" />}
            </View>
            <Text style={{ color: '#fff', marginLeft: 10, fontSize: 14 }}>Remember username</Text>
          </TouchableOpacity>

          <TouchableOpacity style={GlobalStyles.button} onPress={handleLogin}>
            <Text style={GlobalStyles.buttonText}>Log in</Text>
          </TouchableOpacity>

          <TouchableOpacity style={{ marginTop: 20 }}>
            <Text style={{ color: '#1E88E5', textAlign: 'center', fontSize: 14 }}>
              Forgotten your username or password?
            </Text>
          </TouchableOpacity>

          <Text style={{ color: '#888', textAlign: 'center', marginTop: 30, fontSize: 12 }}>
            Cookies must be enabled in your browser
          </Text>

          <TouchableOpacity onPress={() => navigation.navigate('Signup')} style={{ marginTop: 20 }}>
            <Text style={{ color: '#1E88E5', textAlign: 'center', fontSize: 14, fontWeight: 'bold' }}>
              Don't have an account? Sign Up
            </Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </ImageBackground>
  );
}