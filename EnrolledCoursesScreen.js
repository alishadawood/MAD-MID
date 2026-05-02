import React, { useContext } from 'react';
import { View, Text, FlatList, StatusBar, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GlobalStyles } from '../styles/GlobalStyles';
import { AppContext } from '../context/AppContext';
import CourseCard from '../components/CourseCard';

export default function EnrolledCoursesScreen({ navigation }) {
  const { user, theme, enrolledCourses, totalCredits } = useContext(AppContext);

  const containerStyle = theme === 'dark' ? GlobalStyles.containerDark : GlobalStyles.container;
  const textStyle = theme === 'dark' ? GlobalStyles.textDark : GlobalStyles.text;
  const titleStyle = theme === 'dark' ? GlobalStyles.titleDark : GlobalStyles.title;

  // ✅ Use only enrolled courses (no default courses)
  const coursesToShow = enrolledCourses;
  const displayTotalCredits = totalCredits;

  const handleCoursePress = (course) => {
    navigation.navigate('CourseDetail', { course });
  };

  const EmptyCoursesView = () => (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: 50 }}>
      <Ionicons name="book-outline" size={80} color="#1E88E5" style={{ opacity: 0.5 }} />
      <Text style={[titleStyle, { fontSize: 20, marginTop: 20, textAlign: 'center' }]}>No Courses Enrolled Yet</Text>
      <Text style={[textStyle, { fontSize: 14, textAlign: 'center', marginTop: 10, color: '#888' }]}>Tap the "Enroll" button to add courses</Text>
      <TouchableOpacity 
        onPress={() => navigation.navigate('CourseEnrollment')}
        style={{
          backgroundColor: '#1E88E5',
          paddingHorizontal: 25,
          paddingVertical: 12,
          borderRadius: 25,
          flexDirection: 'row',
          alignItems: 'center',
          marginTop: 30,
        }}
      >
        <Ionicons name="add-outline" size={20} color="#fff" />
        <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600', marginLeft: 8 }}>Browse Courses</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: theme === 'dark' ? '#121212' : '#f5f5f5' }}>
      <StatusBar 
        barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} 
        backgroundColor={theme === 'dark' ? '#121212' : '#f5f5f5'}
        translucent={true}
      />
      <View style={[containerStyle, { paddingTop: 20, flex: 1 }]}>
        
        {/* Header */}
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20, marginTop: 5 }}>
          <TouchableOpacity 
            onPress={() => navigation.goBack()}
            style={{ padding: 8, borderRadius: 30, backgroundColor: theme === 'dark' ? '#2a2a2a' : '#f0f0f0' }}
          >
            <Ionicons name="arrow-back" size={24} color={theme === 'dark' ? '#fff' : '#333'} />
          </TouchableOpacity>
          <Text style={[titleStyle, { marginLeft: 15, marginBottom: 0, fontSize: 22 }]}>Enrolled Courses</Text>
          <TouchableOpacity 
            onPress={() => navigation.navigate('CourseEnrollment')}
            style={{
              backgroundColor: '#1E88E5',
              paddingHorizontal: 16,
              paddingVertical: 10,
              borderRadius: 25,
              flexDirection: 'row',
              alignItems: 'center',
              marginLeft: 'auto',
            }}
          >
            <Ionicons name="add-outline" size={18} color="#fff" />
            <Text style={{ color: '#fff', fontSize: 14, fontWeight: '600', marginLeft: 6 }}>Enroll</Text>
          </TouchableOpacity>
        </View>

        {/* Stats Card */}
        <View style={{
          backgroundColor: theme === 'dark' ? '#1e3a5f' : '#E3F2FD',
          borderRadius: 15,
          padding: 16,
          marginBottom: 20,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <View style={{ alignItems: 'center', flex: 1 }}>
            <Text style={{ color: '#1E88E5', fontSize: 12, fontWeight: '500' }}>Courses</Text>
            <Text style={{ color: '#1E88E5', fontSize: 24, fontWeight: 'bold' }}>{coursesToShow.length}</Text>
          </View>
          <View style={{ width: 1, height: 40, backgroundColor: '#1E88E5', opacity: 0.3 }} />
          <View style={{ alignItems: 'center', flex: 1 }}>
            <Text style={{ color: '#1E88E5', fontSize: 12, fontWeight: '500' }}>Credits</Text>
            <Text style={{ color: '#1E88E5', fontSize: 24, fontWeight: 'bold' }}>{displayTotalCredits}</Text>
          </View>
          <View style={{ width: 1, height: 40, backgroundColor: '#1E88E5', opacity: 0.3 }} />
          <View style={{ alignItems: 'center', flex: 1 }}>
            <Text style={{ color: '#1E88E5', fontSize: 12, fontWeight: '500' }}>Limit</Text>
            <Text style={{ color: '#1E88E5', fontSize: 24, fontWeight: 'bold' }}>20</Text>
          </View>
        </View>

        {/* Courses List - Only enrolled courses */}
        {coursesToShow.length === 0 ? (
          <EmptyCoursesView />
        ) : (
          <FlatList
            data={coursesToShow}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={{ marginBottom: 12 }}>
                <CourseCard
                  course={item}
                  theme={theme}
                  onPress={handleCoursePress}
                  showArrow={true}
                />
              </View>
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 100 }}
          />
        )}

      </View>
    </View>
  );
}