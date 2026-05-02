import React, { useContext, useState } from 'react';
import { 
  View, Text, StatusBar, ScrollView, TouchableOpacity, 
  Image, Alert, TextInput 
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GlobalStyles } from '../styles/GlobalStyles';
import { AppContext } from '../context/AppContext';

export default function ProfileScreen({ navigation }) {
  const { user, setUser, theme, enrolledCourses, totalCredits } = useContext(AppContext);
  const [showOptions, setShowOptions] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editSapId, setEditSapId] = useState(user?.sapId || '');
  const [editSemester, setEditSemester] = useState(user?.semester || '5th');
  const [editGpa, setEditGpa] = useState(user?.gpa || '3.5');
  const [editCgpa, setEditCgpa] = useState(user?.cgpa || '3.2');

  const containerStyle = theme === 'dark' ? GlobalStyles.containerDark : GlobalStyles.container;
  const textStyle = theme === 'dark' ? GlobalStyles.textDark : GlobalStyles.text;
  const titleStyle = theme === 'dark' ? GlobalStyles.titleDark : GlobalStyles.title;
  const cardStyle = theme === 'dark' ? GlobalStyles.cardDark : GlobalStyles.card;

  // Gallery se image select
  const pickImageFromGallery = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Needed', 'Please allow access to your gallery');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    if (!result.canceled) {
      updateProfilePic(result.assets[0].uri);
    }
    setShowOptions(false);
  };

  // Camera se photo click
  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Needed', 'Please allow access to your camera');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    if (!result.canceled) {
      updateProfilePic(result.assets[0].uri);
    }
    setShowOptions(false);
  };

  // Profile picture update
  const updateProfilePic = async (imageUri) => {
    try {
      const updatedUser = { ...user, profilePic: imageUri };
      setUser(updatedUser);
      const storedUser = await AsyncStorage.getItem(`user_${user?.email}`);
      if (storedUser) {
        const userData = JSON.parse(storedUser);
        const updatedUserData = { ...userData, profilePic: imageUri };
        await AsyncStorage.setItem(`user_${user?.email}`, JSON.stringify(updatedUserData));
      }
      Alert.alert('Success', 'Profile picture updated!');
    } catch (error) {
      Alert.alert('Error', 'Something went wrong');
    }
  };

  // Save all profile info
  const saveProfileInfo = async () => {
    if (!editName || editName.trim() === '') {
      Alert.alert('Error', 'Please enter your name');
      return;
    }
    if (!editSapId || editSapId.trim() === '') {
      Alert.alert('Error', 'Please enter your SAP ID');
      return;
    }
    const updatedUser = { ...user, name: editName, sapId: editSapId, semester: editSemester, gpa: editGpa, cgpa: editCgpa };
    setUser(updatedUser);
    const storedUser = await AsyncStorage.getItem(`user_${user?.email}`);
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      const updatedUserData = { ...userData, name: editName, sapId: editSapId, semester: editSemester, gpa: editGpa, cgpa: editCgpa };
      await AsyncStorage.setItem(`user_${user?.email}`, JSON.stringify(updatedUserData));
    }
    setIsEditing(false);
    Alert.alert('Success', 'Profile updated!');
  };

  // Get first letter of name
  const getInitial = () => {
    if (user?.name && user.name.length > 0) {
      return user.name.charAt(0).toUpperCase();
    }
    return 'U';
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme === 'dark' ? '#121212' : '#f5f5f5' }}>
      <StatusBar barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} backgroundColor="#1E88E5" translucent={true} />
      <ScrollView 
        style={containerStyle} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 50 }}
      >
        
        {/* Header */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, paddingHorizontal: 15, marginTop: 5 }}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 10, borderRadius: 30, backgroundColor: theme === 'dark' ? '#2a2a2a' : '#f0f0f0' }}>
            <Ionicons name="arrow-back" size={22} color={theme === 'dark' ? '#fff' : '#333'} />
          </TouchableOpacity>
          <Text style={[titleStyle, { marginBottom: 0, fontSize: 22 }]}>Profile</Text>
          {!isEditing && (
            <TouchableOpacity 
              onPress={() => {
                setEditName(user?.name || '');
                setEditSapId(user?.sapId || '');
                setEditSemester(user?.semester || '5th');
                setEditGpa(user?.gpa || '3.5');
                setEditCgpa(user?.cgpa || '3.2');
                setIsEditing(true);
              }} 
              style={{ 
                backgroundColor: '#1E88E5', 
                paddingHorizontal: 16, 
                paddingVertical: 8, 
                borderRadius: 25,
                flexDirection: 'row',
                alignItems: 'center'
              }}
            >
              <Ionicons name="create-outline" size={16} color="#fff" />
              <Text style={{ color: '#fff', fontSize: 13, fontWeight: '500', marginLeft: 5 }}>Edit</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Profile Picture Section */}
        <View style={{ backgroundColor: '#1E88E5', paddingTop: 20, paddingBottom: 25, alignItems: 'center' }}>
          <TouchableOpacity onPress={() => setShowOptions(true)} style={{ alignItems: 'center' }}>
            <View style={{ 
              width: 110, 
              height: 110, 
              borderRadius: 55, 
              backgroundColor: '#fff', 
              justifyContent: 'center', 
              alignItems: 'center', 
              overflow: 'hidden',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 3 },
              shadowOpacity: 0.2,
              shadowRadius: 5,
              elevation: 5
            }}>
              {user?.profilePic ? (
                <Image source={{ uri: user.profilePic }} style={{ width: 110, height: 110 }} />
              ) : (
                <Text style={{ fontSize: 48, color: '#1E88E5', fontWeight: 'bold' }}>
                  {getInitial()}
                </Text>
              )}
            </View>
            <View style={{ 
              position: 'absolute', 
              bottom: 5, 
              right: 10, 
              backgroundColor: '#1E88E5', 
              borderRadius: 20,
              padding: 6,
              borderWidth: 2,
              borderColor: '#fff'
            }}>
              <Ionicons name="camera" size={16} color="#fff" />
            </View>
            <Text style={{ color: '#fff', fontSize: 12, marginTop: 10, fontWeight: '500' }}>Change Picture</Text>
          </TouchableOpacity>
        </View>

        {/* Edit Mode - Save/Cancel buttons */}
        {isEditing ? (
          <View style={{ paddingHorizontal: 20, marginTop: 20, paddingBottom: 40 }}>
            <Text style={[textStyle, { fontWeight: 'bold', marginBottom: 8, color: '#888' }]}>Full Name</Text>
            <TextInput style={[GlobalStyles.input, { marginBottom: 15, borderRadius: 12 }]} value={editName} onChangeText={setEditName} placeholder="Enter your name" />
            
            <Text style={[textStyle, { fontWeight: 'bold', marginBottom: 8, color: '#888' }]}>SAP ID</Text>
            <TextInput style={[GlobalStyles.input, { marginBottom: 15, borderRadius: 12 }]} value={editSapId} onChangeText={setEditSapId} placeholder="Enter SAP ID" keyboardType="numeric" />
            
            <Text style={[textStyle, { fontWeight: 'bold', marginBottom: 8, color: '#888' }]}>Semester</Text>
            <TextInput style={[GlobalStyles.input, { marginBottom: 15, borderRadius: 12 }]} value={editSemester} onChangeText={setEditSemester} placeholder="e.g., 5th Semester" />
            
            <Text style={[textStyle, { fontWeight: 'bold', marginBottom: 8, color: '#888' }]}>GPA</Text>
            <TextInput style={[GlobalStyles.input, { marginBottom: 15, borderRadius: 12 }]} value={editGpa} onChangeText={setEditGpa} placeholder="e.g., 3.5" keyboardType="numeric" />
            
            <Text style={[textStyle, { fontWeight: 'bold', marginBottom: 8, color: '#888' }]}>CGPA</Text>
            <TextInput style={[GlobalStyles.input, { marginBottom: 20, borderRadius: 12 }]} value={editCgpa} onChangeText={setEditCgpa} placeholder="e.g., 3.2" keyboardType="numeric" />
            
            {/* Save and Cancel Buttons */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 20, marginBottom: 30 }}>
              <TouchableOpacity 
                style={{ backgroundColor: '#1E88E5', paddingVertical: 14, borderRadius: 12, flex: 0.48, alignItems: 'center' }} 
                onPress={saveProfileInfo}
              >
                <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Save</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={{ backgroundColor: '#888', paddingVertical: 14, borderRadius: 12, flex: 0.48, alignItems: 'center' }} 
                onPress={() => {
                  setIsEditing(false);
                  setEditName(user?.name || '');
                  setEditSapId(user?.sapId || '');
                  setEditSemester(user?.semester || '5th');
                  setEditGpa(user?.gpa || '3.5');
                  setEditCgpa(user?.cgpa || '3.2');
                }}
              >
                <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          // View Mode
          <>
            <View style={{ alignItems: 'center', marginBottom: 25, marginTop: 20 }}>
              <Text style={{ fontSize: 24, fontWeight: 'bold', color: textStyle.color }}>{user?.name || 'Alisha Dawood'}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
                <Ionicons name="card-outline" size={16} color="#888" />
                <Text style={{ fontSize: 14, color: '#888', marginLeft: 5 }}>SAP ID: {user?.sapId || '59187'}</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                <Ionicons name="mail-outline" size={16} color="#888" />
                <Text style={{ fontSize: 14, color: '#888', marginLeft: 5 }}>{user?.email || '59187@students.riphah.edu.pk'}</Text>
              </View>
            </View>

            {/* Stats Cards */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25, paddingHorizontal: 15 }}>
              <View style={[cardStyle, { alignItems: 'center', flex: 0.48, paddingVertical: 15, borderRadius: 15 }]}>
                <Ionicons name="book-outline" size={32} color="#1E88E5" />
                <Text style={[titleStyle, { fontSize: 28, marginBottom: 0, marginTop: 8 }]}>{enrolledCourses.length}</Text>
                <Text style={[textStyle, { fontSize: 12, color: '#888', marginTop: 4 }]}>ENROLLED COURSES</Text>
              </View>
              <View style={[cardStyle, { alignItems: 'center', flex: 0.48, paddingVertical: 15, borderRadius: 15 }]}>
                <Ionicons name="stats-chart-outline" size={32} color="#1E88E5" />
                <Text style={[titleStyle, { fontSize: 28, marginBottom: 0, marginTop: 8 }]}>{totalCredits}</Text>
                <Text style={[textStyle, { fontSize: 12, color: '#888', marginTop: 4 }]}>TOTAL CREDITS</Text>
              </View>
            </View>

            {/* Personal Information */}
            <View style={[cardStyle, { marginHorizontal: 15, borderRadius: 15, padding: 18, marginBottom: 30 }]}>
              <Text style={[titleStyle, { fontSize: 18, marginBottom: 18 }]}>Personal Information</Text>
              <View style={{ flexDirection: 'row', marginBottom: 15, alignItems: 'center' }}>
                <View style={{ width: 35 }}><Ionicons name="person-outline" size={20} color="#1E88E5" /></View>
                <View style={{ flex: 1 }}>
                  <Text style={[textStyle, { fontWeight: 'bold', fontSize: 12, color: '#888' }]}>Full Name</Text>
                  <Text style={[textStyle, { fontSize: 16, marginTop: 2 }]}>{user?.name || 'Alisha Dawood'}</Text>
                </View>
              </View>
              <View style={{ flexDirection: 'row', marginBottom: 15, alignItems: 'center' }}>
                <View style={{ width: 35 }}><Ionicons name="card-outline" size={20} color="#1E88E5" /></View>
                <View style={{ flex: 1 }}>
                  <Text style={[textStyle, { fontWeight: 'bold', fontSize: 12, color: '#888' }]}>SAP ID</Text>
                  <Text style={[textStyle, { fontSize: 16, marginTop: 2 }]}>{user?.sapId || '59187'}</Text>
                </View>
              </View>
              <View style={{ flexDirection: 'row', marginBottom: 15, alignItems: 'center' }}>
                <View style={{ width: 35 }}><Ionicons name="book-outline" size={20} color="#1E88E5" /></View>
                <View style={{ flex: 1 }}>
                  <Text style={[textStyle, { fontWeight: 'bold', fontSize: 12, color: '#888' }]}>Semester</Text>
                  <Text style={[textStyle, { fontSize: 16, marginTop: 2 }]}>{user?.semester || '5th'}</Text>
                </View>
              </View>
              <View style={{ flexDirection: 'row', marginBottom: 15, alignItems: 'center' }}>
                <View style={{ width: 35 }}><Ionicons name="stats-chart-outline" size={20} color="#1E88E5" /></View>
                <View style={{ flex: 1 }}>
                  <Text style={[textStyle, { fontWeight: 'bold', fontSize: 12, color: '#888' }]}>GPA</Text>
                  <Text style={[textStyle, { fontSize: 16, marginTop: 2 }]}>{user?.gpa || '3.5'}</Text>
                </View>
              </View>
              <View style={{ flexDirection: 'row', marginBottom: 15, alignItems: 'center' }}>
                <View style={{ width: 35 }}><Ionicons name="analytics-outline" size={20} color="#1E88E5" /></View>
                <View style={{ flex: 1 }}>
                  <Text style={[textStyle, { fontWeight: 'bold', fontSize: 12, color: '#888' }]}>CGPA</Text>
                  <Text style={[textStyle, { fontSize: 16, marginTop: 2 }]}>{user?.cgpa || '3.2'}</Text>
                </View>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ width: 35 }}><Ionicons name="book-outline" size={20} color="#1E88E5" /></View>
                <View style={{ flex: 1 }}>
                  <Text style={[textStyle, { fontWeight: 'bold', fontSize: 12, color: '#888' }]}>Enrolled Courses</Text>
                  <Text style={[textStyle, { fontSize: 16, marginTop: 2 }]}>{enrolledCourses.length}</Text>
                </View>
              </View>
            </View>
          </>
        )}

        {/* Modal for Gallery/Camera */}
        {showOptions && (
          <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'center', padding: 20, zIndex: 1000 }}>
            <View style={[cardStyle, { padding: 25, borderRadius: 20, marginHorizontal: 0 }]}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <Text style={[titleStyle, { fontSize: 20 }]}>Profile Picture</Text>
                <TouchableOpacity onPress={() => setShowOptions(false)}>
                  <Ionicons name="close" size={28} color={theme === 'dark' ? '#fff' : '#333'} />
                </TouchableOpacity>
              </View>
              <TouchableOpacity style={{ backgroundColor: '#1E88E5', padding: 15, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }} onPress={pickImageFromGallery}>
                <Ionicons name="images-outline" size={24} color="#fff" />
                <Text style={{ color: '#fff', fontSize: 16, fontWeight: '500', marginLeft: 10 }}>Choose from Gallery</Text>
              </TouchableOpacity>
              <TouchableOpacity style={{ backgroundColor: '#34C759', padding: 15, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }} onPress={takePhoto}>
                <Ionicons name="camera-outline" size={24} color="#fff" />
                <Text style={{ color: '#fff', fontSize: 16, fontWeight: '500', marginLeft: 10 }}>Take a Photo</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

      </ScrollView>
    </View>
  );
}