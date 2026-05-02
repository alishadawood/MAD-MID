import React, { useContext } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GlobalStyles } from '../styles/GlobalStyles';
import { AppContext } from '../context/AppContext';

export default function TimetableScreen({ navigation }) {
  const { theme, enrolledCourses } = useContext(AppContext);

  const containerStyle = theme === 'dark' ? GlobalStyles.containerDark : GlobalStyles.container;
  const textStyle = theme === 'dark' ? GlobalStyles.textDark : GlobalStyles.text;
  const titleStyle = theme === 'dark' ? GlobalStyles.titleDark : GlobalStyles.title;
  const cardStyle = theme === 'dark' ? GlobalStyles.cardDark : GlobalStyles.card;

  const courseSchedule = {
    'Mobile App Development': { day: 'Monday', time: '10:00 AM - 12:00 PM', instructor: 'Ms. Kausar Nasreen', room: 'Lab 3', duration: '2 hours' },
    'Web Development': { day: 'Tuesday', time: '09:00 AM - 11:00 AM', instructor: 'Mr. Ali Raza', room: 'Room 204', duration: '2 hours' },
    'Database Systems': { day: 'Wednesday', time: '11:00 AM - 01:00 PM', instructor: 'Ms. Saba Asim', room: 'Lab 1', duration: '2 hours' },
    'Operating Systems': { day: 'Thursday', time: '02:00 PM - 04:00 PM', instructor: 'Mr. Bilal Ahmed', room: 'Room 101', duration: '2 hours' },
    'Computer Networks': { day: 'Friday', time: '09:00 AM - 11:00 AM', instructor: 'Ms. Fatima Khan', room: 'Lab 2', duration: '2 hours' },
    'Applied Physics': { day: 'Monday', time: '08:00 AM - 09:30 AM', instructor: 'Ms. Shabeya Kanwal', room: 'Room 5', duration: '1.5 hours' },
    'Parallel and Distributed Computing': { day: 'Tuesday', time: '01:00 PM - 03:00 PM', instructor: 'Dr. Ahmed Hassan', room: 'Lab 3', duration: '2 hours' },
    'Data Structures': { day: 'Wednesday', time: '09:00 AM - 11:00 AM', instructor: 'Ms. Seemab Karim', room: 'Lab 1', duration: '2 hours' },
    'Software Engineering': { day: 'Thursday', time: '11:00 AM - 01:00 PM', instructor: 'Mr. Usman Khalid', room: 'Room 204', duration: '2 hours' },
    'Artificial Intelligence': { day: 'Friday', time: '01:00 PM - 03:00 PM', instructor: 'Dr. Zain Malik', room: 'Lab 2', duration: '2 hours' },
    'Digital Logic & Design': { day: 'Monday', time: '02:00 PM - 04:00 PM', instructor: 'Ms. Ayesha Tariq', room: 'Room 101', duration: '2 hours' },
  };

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  
  const getTimetableForDay = (day) => {
    return enrolledCourses.filter(course => {
      const schedule = courseSchedule[course.name];
      return schedule && schedule.day === day;
    });
  };

  const totalCredits = enrolledCourses.reduce((sum, c) => sum + (c.credits || 3), 0);

  return (
    <View style={{ flex: 1, backgroundColor: theme === 'dark' ? '#121212' : '#f5f5f5' }}>
      <StatusBar barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} backgroundColor={theme === 'dark' ? '#121212' : '#f5f5f5'} translucent={true} />
      <ScrollView style={containerStyle} showsVerticalScrollIndicator={false}>
        
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 25, marginTop: 5 }}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 10, borderRadius: 30, backgroundColor: theme === 'dark' ? '#2a2a2a' : '#f0f0f0' }}>
            <Ionicons name="arrow-back" size={22} color={theme === 'dark' ? '#fff' : '#333'} />
          </TouchableOpacity>
          <Text style={[titleStyle, { marginLeft: 15, marginBottom: 0, fontSize: 22 }]}>📅 My Timetable</Text>
        </View>

        <View style={{ backgroundColor: theme === 'dark' ? '#1e3a5f' : '#E3F2FD', borderRadius: 15, padding: 16, marginBottom: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View style={{ alignItems: 'center', flex: 1 }}>
            <Ionicons name="book-outline" size={22} color="#1E88E5" />
            <Text style={{ color: '#1E88E5', fontSize: 20, fontWeight: 'bold', marginTop: 5 }}>{enrolledCourses.length}</Text>
            <Text style={{ color: '#1E88E5', fontSize: 11, fontWeight: '500' }}>COURSES</Text>
          </View>
          <View style={{ width: 1, height: 50, backgroundColor: '#1E88E5', opacity: 0.3 }} />
          <View style={{ alignItems: 'center', flex: 1 }}>
            <Ionicons name="stats-chart-outline" size={22} color="#1E88E5" />
            <Text style={{ color: '#1E88E5', fontSize: 20, fontWeight: 'bold', marginTop: 5 }}>{totalCredits}</Text>
            <Text style={{ color: '#1E88E5', fontSize: 11, fontWeight: '500' }}>CREDITS</Text>
          </View>
          <View style={{ width: 1, height: 50, backgroundColor: '#1E88E5', opacity: 0.3 }} />
          <View style={{ alignItems: 'center', flex: 1 }}>
            <Ionicons name="calendar-outline" size={22} color="#1E88E5" />
            <Text style={{ color: '#1E88E5', fontSize: 20, fontWeight: 'bold', marginTop: 5 }}>{days.length}</Text>
            <Text style={{ color: '#1E88E5', fontSize: 11, fontWeight: '500' }}>DAYS</Text>
          </View>
        </View>

        {days.map((day) => {
          const dayCourses = getTimetableForDay(day);
          return (
            <View key={day} style={[cardStyle, { marginBottom: 16, borderRadius: 15, overflow: 'hidden' }]}>
              <View style={{ backgroundColor: '#1E88E5', padding: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ color: '#fff', fontSize: 16, fontWeight: 'bold' }}>{day}</Text>
                <View style={{ backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 }}>
                  <Text style={{ color: '#fff', fontSize: 12 }}>{dayCourses.length} classes</Text>
                </View>
              </View>
              <View style={{ padding: 15 }}>
                {dayCourses.length > 0 ? (
                  dayCourses.map((course, index) => {
                    const schedule = courseSchedule[course.name];
                    return (
                      <View key={course.id} style={{ marginBottom: index === dayCourses.length - 1 ? 0 : 20 }}>
                        <Text style={[textStyle, { fontWeight: 'bold', fontSize: 16, marginBottom: 10, color: '#1E88E5' }]}>{course.name}</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                          <View style={{ width: 28 }}><Ionicons name="time-outline" size={18} color="#1E88E5" /></View>
                          <Text style={[textStyle, { fontSize: 14, color: '#666' }]}>{schedule?.time || 'Time not assigned'}</Text>
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                          <View style={{ width: 28 }}><Ionicons name="hourglass-outline" size={18} color="#1E88E5" /></View>
                          <Text style={[textStyle, { fontSize: 14, color: '#666' }]}>{schedule?.duration || '2 hours'}</Text>
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                          <View style={{ width: 28 }}><Ionicons name="person-outline" size={18} color="#1E88E5" /></View>
                          <Text style={[textStyle, { fontSize: 14, color: '#666' }]}>{schedule?.instructor || 'Staff'}</Text>
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                          <View style={{ width: 28 }}><Ionicons name="location-outline" size={18} color="#1E88E5" /></View>
                          <Text style={[textStyle, { fontSize: 14, color: '#666' }]}>{schedule?.room || 'Not assigned'}</Text>
                        </View>
                        {index !== dayCourses.length - 1 && <View style={{ height: 1, backgroundColor: '#ddd', marginVertical: 15 }} />}
                      </View>
                    );
                  })
                ) : (
                  <View style={{ alignItems: 'center', paddingVertical: 25 }}>
                    <Ionicons name="calendar-outline" size={45} color="#ccc" />
                    <Text style={[textStyle, { color: '#888', marginTop: 12, fontStyle: 'italic', fontSize: 14 }]}>No classes on {day}</Text>
                    <Text style={{ color: '#aaa', fontSize: 12, marginTop: 6 }}>Enroll in courses to see schedule</Text>
                  </View>
                )}
              </View>
            </View>
          );
        })}

        <View style={{ marginTop: 10, marginBottom: 20, padding: 15, backgroundColor: theme === 'dark' ? '#1e3a5f' : '#E3F2FD', borderRadius: 12, alignItems: 'center', flexDirection: 'row', justifyContent: 'center' }}>
          <Ionicons name="information-circle-outline" size={18} color="#1E88E5" />
          <Text style={{ color: '#1E88E5', fontSize: 12, textAlign: 'center', marginLeft: 8 }}>Timetable updates automatically when you enroll or withdraw</Text>
        </View>

      </ScrollView>
    </View>
  );
}