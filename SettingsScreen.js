import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, Switch, Alert, StatusBar, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GlobalStyles } from '../styles/GlobalStyles';
import { AppContext } from '../context/AppContext';

export default function SettingsScreen({ navigation }) {
  const { theme, toggleTheme, logoutUser, user } = useContext(AppContext);

  const containerStyle = theme === 'dark' ? GlobalStyles.containerDark : GlobalStyles.container;
  const textStyle = theme === 'dark' ? GlobalStyles.textDark : GlobalStyles.text;
  const titleStyle = theme === 'dark' ? GlobalStyles.titleDark : GlobalStyles.title;
  const cardStyle = theme === 'dark' ? GlobalStyles.cardDark : GlobalStyles.card;

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', onPress: async () => { 
          await logoutUser(); 
          navigation.replace('Auth'); 
        } 
      }
    ]);
  };

  const handleResetData = async () => {
    Alert.alert('Reset Data', 'This will clear all saved student data. Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset', onPress: async () => {
          await AsyncStorage.removeItem(`user_${user?.email}`);
          await AsyncStorage.removeItem(`enrolledCourses_${user?.email}`);
          Alert.alert('Success', 'All data has been reset!');
          await logoutUser();
          navigation.replace('Auth');
        }
      }
    ]);
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme === 'dark' ? '#121212' : '#f5f5f5' }}>
      <StatusBar 
        barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} 
        backgroundColor={theme === 'dark' ? '#121212' : '#f5f5f5'}
        translucent={true}
      />
      <ScrollView 
        style={containerStyle}
        contentContainerStyle={{ paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
      >
        
        {/* Header with Back Button */}
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 25, marginTop: 5 }}>
          <TouchableOpacity 
            onPress={() => navigation.goBack()}
            style={{
              padding: 10,
              borderRadius: 30,
              backgroundColor: theme === 'dark' ? '#2a2a2a' : '#f0f0f0',
            }}
          >
            <Ionicons name="arrow-back" size={22} color={theme === 'dark' ? '#fff' : '#333'} />
          </TouchableOpacity>
          <Text style={[titleStyle, { marginLeft: 15, marginBottom: 0, fontSize: 24 }]}>Settings</Text>
        </View>

        {/* Profile Info Card */}
        <View style={[cardStyle, { 
          marginBottom: 25, 
          borderRadius: 15,
          padding: 18,
          flexDirection: 'row',
          alignItems: 'center'
        }]}>
          <View style={{
            width: 50,
            height: 50,
            borderRadius: 25,
            backgroundColor: '#1E88E5',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <Ionicons name="person" size={28} color="#fff" />
          </View>
          <View style={{ marginLeft: 15, flex: 1 }}>
            <Text style={[textStyle, { fontWeight: 'bold', fontSize: 16 }]}>{user?.name || 'Student'}</Text>
            <Text style={{ color: '#888', fontSize: 12, marginTop: 2 }}>{user?.email || 'student@riphah.edu.pk'}</Text>
          </View>
        </View>

        {/* Appearance Section */}
        <Text style={[textStyle, { fontWeight: 'bold', fontSize: 14, color: '#888', marginBottom: 12, marginLeft: 5 }]}>
          APPEARANCE
        </Text>
        
        <View style={[cardStyle, { 
          flexDirection: 'row', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          borderRadius: 12,
          padding: 16,
          marginBottom: 25
        }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: theme === 'dark' ? '#2a2a2a' : '#E3F2FD',
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              <Ionicons name="moon-outline" size={22} color="#1E88E5" />
            </View>
            <Text style={[textStyle, { marginLeft: 15, fontSize: 16, fontWeight: '500' }]}>Dark Mode</Text>
          </View>
          <Switch
            value={theme === 'dark'}
            onValueChange={toggleTheme}
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={theme === 'dark' ? '#f5dd4b' : '#f4f3f4'}
          />
        </View>

        {/* Data Management Section */}
        <Text style={[textStyle, { fontWeight: 'bold', fontSize: 14, color: '#888', marginBottom: 12, marginLeft: 5 }]}>
          DATA MANAGEMENT
        </Text>

        <TouchableOpacity 
          style={[cardStyle, { 
            flexDirection: 'row', 
            alignItems: 'center',
            borderRadius: 12,
            padding: 16,
            marginBottom: 12
          }]}
          onPress={handleResetData}
          activeOpacity={0.7}
        >
          <View style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: '#FFE5E5',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <Ionicons name="refresh-outline" size={22} color="#FF3B30" />
          </View>
          <View style={{ flex: 1, marginLeft: 15 }}>
            <Text style={[textStyle, { fontSize: 16, fontWeight: '500', color: '#FF3B30' }]}>Reset All Data</Text>
            <Text style={{ color: '#888', fontSize: 12, marginTop: 2 }}>Clear all saved student data</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#888" />
        </TouchableOpacity>

        <TouchableOpacity 
          style={[cardStyle, { 
            flexDirection: 'row', 
            alignItems: 'center',
            borderRadius: 12,
            padding: 16,
            marginBottom: 12
          }]}
          onPress={handleLogout}
          activeOpacity={0.7}
        >
          <View style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: '#FFE5E5',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <Ionicons name="log-out-outline" size={22} color="#FF3B30" />
          </View>
          <View style={{ flex: 1, marginLeft: 15 }}>
            <Text style={[textStyle, { fontSize: 16, fontWeight: '500', color: '#FF3B30' }]}>Logout</Text>
            <Text style={{ color: '#888', fontSize: 12, marginTop: 2 }}>Sign out from your account</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#888" />
        </TouchableOpacity>

       

      </ScrollView>
    </View>
  );
}