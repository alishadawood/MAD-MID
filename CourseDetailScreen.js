import React, { useContext, useState } from 'react';
import { View, Text, TouchableOpacity, Alert, StatusBar, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GlobalStyles } from '../styles/GlobalStyles';
import { AppContext } from '../context/AppContext';

export default function CourseDetailScreen({ navigation, route }) {
  const { course } = route.params;
  const { theme, withdrawCourse, user } = useContext(AppContext);
  const [showConfirm, setShowConfirm] = useState(false);

  const containerStyle = theme === 'dark' ? GlobalStyles.containerDark : GlobalStyles.container;
  const textStyle = theme === 'dark' ? GlobalStyles.textDark : GlobalStyles.text;
  const titleStyle = theme === 'dark' ? GlobalStyles.titleDark : GlobalStyles.title;
  const cardStyle = theme === 'dark' ? GlobalStyles.cardDark : GlobalStyles.card;

  const handleWithdraw = () => {
    setShowConfirm(true);
  };

  const confirmWithdraw = () => {
    withdrawCourse(course.id);
    setShowConfirm(false);
    Alert.alert('Success', `Withdrawn from ${course.name}`, [{ text: 'OK', onPress: () => navigation.goBack() }]);
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme === 'dark' ? '#121212' : '#f5f5f5' }}>
      <StatusBar barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} backgroundColor={theme === 'dark' ? '#121212' : '#f5f5f5'} translucent={true} />
      <ScrollView style={containerStyle} showsVerticalScrollIndicator={false}>
        
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 25, marginTop: 5 }}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 10, borderRadius: 30, backgroundColor: theme === 'dark' ? '#2a2a2a' : '#f0f0f0' }}>
            <Ionicons name="arrow-back" size={22} color={theme === 'dark' ? '#fff' : '#333'} />
          </TouchableOpacity>
          <Text style={[titleStyle, { marginLeft: 15, marginBottom: 0, fontSize: 20 }]}>{course.code}</Text>
        </View>

        <View style={[cardStyle, { marginBottom: 20, alignItems: 'center', padding: 20 }]}>
          <Text style={[titleStyle, { fontSize: 22, textAlign: 'center', marginBottom: 10 }]}>{course.name}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 5 }}>
            <Ionicons name="book-outline" size={18} color="#1E88E5" />
            <Text style={[textStyle, { color: '#1E88E5', marginLeft: 8, fontWeight: '500' }]}>{course.credits} Credit Hours</Text>
          </View>
        </View>

        <View style={[cardStyle, { marginBottom: 20 }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 15 }}>
            <Ionicons name="information-circle-outline" size={22} color="#1E88E5" />
            <Text style={[textStyle, { fontWeight: 'bold', fontSize: 18, marginLeft: 10 }]}>Course Details</Text>
          </View>
          <Text style={[textStyle, { lineHeight: 24, fontSize: 15 }]}>
            {course.description || 'Covers fundamental concepts including dynamic arrays, linked lists, stacks, queues, trees, heaps, and tables. Implement structures in C++ and learn to select appropriate data structures for various scenarios. Course prerequisites: Object Oriented Programming. Grading: Quizzes (10%), Assignments (10%), Lab (20%), Project (10%), Midterm (15%), Final (30%), Participation (5%).'}
          </Text>
        </View>

        <View style={[cardStyle, { marginBottom: 20 }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 15 }}>
            <Ionicons name="alert-circle-outline" size={22} color="#FF3B30" />
            <Text style={[textStyle, { fontWeight: 'bold', fontSize: 18, marginLeft: 10 }]}>Course Actions</Text>
          </View>
          <TouchableOpacity style={[GlobalStyles.button, { backgroundColor: '#FF3B30', borderRadius: 12, padding: 14 }]} onPress={handleWithdraw}>
            <Text style={GlobalStyles.buttonText}>Withdraw from Course</Text>
          </TouchableOpacity>
        </View>

        <View style={{ alignItems: 'center', marginTop: 10, marginBottom: 20 }}>
          <Ionicons name="mail-outline" size={16} color="#888" />
          <Text style={[textStyle, { textAlign: 'center', color: '#888', marginTop: 5, fontSize: 12 }]}>{user?.email || '54909@students.riphah.edu.pk'}</Text>
        </View>

        {showConfirm && (
          <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'center', padding: 20, zIndex: 1000 }}>
            <View style={[cardStyle, { padding: 25, borderRadius: 20 }]}>
              <View style={{ alignItems: 'center', marginBottom: 20 }}>
                <View style={{ width: 50, height: 50, borderRadius: 25, backgroundColor: '#FF3B30', justifyContent: 'center', alignItems: 'center' }}>
                  <Ionicons name="warning-outline" size={28} color="#fff" />
                </View>
              </View>
              <Text style={[titleStyle, { fontSize: 20, textAlign: 'center', marginBottom: 10 }]}>Confirm Withdrawal</Text>
              <Text style={[textStyle, { textAlign: 'center', marginBottom: 25, fontSize: 14 }]}>Are you sure you want to withdraw from {course.name}?</Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <TouchableOpacity style={{ flex: 0.48, padding: 14, backgroundColor: '#ccc', borderRadius: 12, alignItems: 'center' }} onPress={() => setShowConfirm(false)}>
                  <Text style={{ color: '#333', fontWeight: 'bold', fontSize: 14 }}>CANCEL</Text>
                </TouchableOpacity>
                <TouchableOpacity style={{ flex: 0.48, padding: 14, backgroundColor: '#FF3B30', borderRadius: 12, alignItems: 'center' }} onPress={confirmWithdraw}>
                  <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 14 }}>YES, WITHDRAW</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

      </ScrollView>
    </View>
  );
}