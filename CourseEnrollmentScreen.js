import React, { useState, useContext } from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GlobalStyles } from '../styles/GlobalStyles';
import { AppContext } from '../context/AppContext';

export default function CourseEnrollmentScreen({ navigation }) {
  const { user, theme, enrolledCourses, enrollCourse, totalCredits } = useContext(AppContext);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const containerStyle = theme === 'dark' ? GlobalStyles.containerDark : GlobalStyles.container;
  const textStyle = theme === 'dark' ? GlobalStyles.textDark : GlobalStyles.text;
  const titleStyle = theme === 'dark' ? GlobalStyles.titleDark : GlobalStyles.title;
  const cardStyle = theme === 'dark' ? GlobalStyles.cardDark : GlobalStyles.card;

  const availableCourses = [
    { id: '101', code: 'CS101', name: 'Parallel and Distributed Computing', credits: 3, description: 'Computing tasks shared across multiple systems.' },
    { id: '102', code: 'CS102', name: 'Data Structures', credits: 3, description: 'Study of data organization and algorithms' },
    { id: '103', code: 'CS103', name: 'Database Systems', credits: 3, description: 'Introduction to database management systems' },
    { id: '104', code: 'CS104', name: 'Operating Systems', credits: 3, description: 'Management of computer hardware and software' },
    { id: '105', code: 'CS105', name: 'Computer Networks', credits: 3, description: 'Communication between computer systems' },
    { id: '106', code: 'CS106', name: 'Applied Physics', credits: 3, description: 'Physics principles for computer science' },
    { id: '107', code: 'CS107', name: 'Mobile App Development', credits: 3, description: 'Developing mobile applications for iOS and Android' },
    { id: '108', code: 'CS108', name: 'Digital Logic & Design', credits: 3, description: 'Introduction to digital circuits and logic' },
    { id: '109', code: 'CS109', name: 'Software Engineering', credits: 3, description: 'Software development lifecycle and methodologies' },
    { id: '110', code: 'CS110', name: 'Artificial Intelligence', credits: 3, description: 'Intelligent systems and machine learning' },
  ];

  const enrolledIds = enrolledCourses.map(c => c.id);
  const filteredCourses = availableCourses.filter(c => !enrolledIds.includes(c.id));

  const selectCourse = (course) => {
    if (selectedCourse && selectedCourse.id === course.id) {
      setSelectedCourse(null);
    } else {
      setSelectedCourse(course);
    }
  };

  const handleEnroll = () => {
    if (!selectedCourse) {
      Alert.alert('Error', 'Please select a course to enroll');
      return;
    }
    const newTotalCredits = totalCredits + selectedCourse.credits;
    if (newTotalCredits > 20) {
      Alert.alert('Error', `Cannot exceed 20 credits. Current: ${totalCredits}/20`);
      return;
    }
    enrollCourse(selectedCourse);
    Alert.alert('Success', `Successfully enrolled in ${selectedCourse.name} (${selectedCourse.code}). Total Credits: ${newTotalCredits}`, [{ text: 'OK', onPress: () => navigation.goBack() }]);
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme === 'dark' ? '#121212' : '#f5f5f5' }}>
      <StatusBar barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} backgroundColor={theme === 'dark' ? '#121212' : '#f5f5f5'} translucent={true} />
      <View style={[containerStyle, { paddingTop: 20 }]}>
        
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 25, marginTop: 5 }}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 8, borderRadius: 30, backgroundColor: theme === 'dark' ? '#2a2a2a' : '#f0f0f0' }}>
            <Ionicons name="arrow-back" size={24} color={theme === 'dark' ? '#fff' : '#333'} />
          </TouchableOpacity>
          <Text style={[titleStyle, { marginLeft: 15, marginBottom: 0 }]}>Available Courses</Text>
        </View>

        <View style={{ backgroundColor: theme === 'dark' ? '#1e3a5f' : '#E3F2FD', borderRadius: 15, padding: 16, marginBottom: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View style={{ alignItems: 'center', flex: 1 }}>
            <Text style={{ color: '#1E88E5', fontSize: 12, fontWeight: '500' }}>Selected</Text>
            <Text style={{ color: '#1E88E5', fontSize: 22, fontWeight: 'bold' }}>{selectedCourse ? '1' : '0'}</Text>
          </View>
          <View style={{ width: 1, height: 40, backgroundColor: '#1E88E5', opacity: 0.3 }} />
          <View style={{ alignItems: 'center', flex: 1 }}>
            <Text style={{ color: '#1E88E5', fontSize: 12, fontWeight: '500' }}>Current Credits</Text>
            <Text style={{ color: '#1E88E5', fontSize: 22, fontWeight: 'bold' }}>{totalCredits}</Text>
          </View>
          <View style={{ width: 1, height: 40, backgroundColor: '#1E88E5', opacity: 0.3 }} />
          <View style={{ alignItems: 'center', flex: 1 }}>
            <Text style={{ color: '#1E88E5', fontSize: 12, fontWeight: '500' }}>Limit</Text>
            <Text style={{ color: '#1E88E5', fontSize: 22, fontWeight: 'bold' }}>20</Text>
          </View>
        </View>

        <FlatList
          data={filteredCourses}
          keyExtractor={(item) => `available_${item.id}`}
          renderItem={({ item }) => {
            const isSelected = selectedCourse && selectedCourse.id === item.id;
            return (
              <TouchableOpacity style={[cardStyle, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, borderRadius: 12, padding: 15 }]} onPress={() => selectCourse(item)}>
                <View style={{ flex: 1 }}>
                  <Text style={[textStyle, { fontWeight: 'bold', fontSize: 16 }]}>{item.name} ({item.code})</Text>
                  <Text style={{ color: '#666', fontSize: 13, marginTop: 4 }}>{item.credits} Credit Hours</Text>
                  <Text style={{ color: '#666', fontSize: 12, marginTop: 4 }}>{item.description}</Text>
                </View>
                <View style={{ width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: isSelected ? '#1E88E5' : '#666', backgroundColor: isSelected ? '#1E88E5' : 'transparent', justifyContent: 'center', alignItems: 'center' }}>
                  {isSelected && <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: '#fff' }} />}
                </View>
              </TouchableOpacity>
            );
          }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
        />

        {selectedCourse && (
          <TouchableOpacity style={[GlobalStyles.button, { marginTop: 20, marginBottom: 20, backgroundColor: '#1E88E5', borderRadius: 12, padding: 15 }]} onPress={handleEnroll}>
            <Text style={GlobalStyles.buttonText}>Enroll in {selectedCourse.name}</Text>
          </TouchableOpacity>
        )}

      </View>
    </View>
  );
}