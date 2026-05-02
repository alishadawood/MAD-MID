import React, { useContext, useState } from 'react';
import { 
  View, Text, ScrollView, TouchableOpacity, 
  StatusBar, Modal, Alert, Image 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GlobalStyles } from '../styles/GlobalStyles';
import { AppContext } from '../context/AppContext';

export default function HomeScreen({ navigation }) {
  const { user, theme, enrolledCourses, totalCredits } = useContext(AppContext);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const containerStyle = theme === 'dark' ? GlobalStyles.containerDark : GlobalStyles.container;
  const textStyle = theme === 'dark' ? GlobalStyles.textDark : GlobalStyles.text;
  const cardStyle = theme === 'dark' ? GlobalStyles.cardDark : GlobalStyles.card;

  const events = [
    { 
      id: 1, 
      title: 'Free Medical Camp for all students – Register now!', 
      fullDescription: 'Assalam-o-Alaikum,\n\nRespected All,\nWe are pleased to announce a Free Medical Camp.\n\nContact: +92312-5478932\n\nRegards,\nMs. Saba Asim\nPrincipal RCN GGC'
    },
    { 
      id: 2, 
      title: 'SSD Student Trip to Ayubia Pipeline, Murree!', 
      fullDescription: 'Join us for an exciting trip to Murree!\n\nDate: 15th December 2025\nTime: 7:00 AM\nVenue: University Main Gate\n\nLimited seats available. Register soon!'
    },
  ];

  const handleViewMore = (event) => {
    setSelectedEvent(event);
    setModalVisible(true);
  };

  const calendarDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Get first letter of name
  const getInitial = () => {
    if (user?.name && user.name.length > 0) {
      return user.name.charAt(0).toUpperCase();
    }
    return 'U';
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#1E88E5' }}>
      <StatusBar 
        barStyle="light-content" 
        backgroundColor="#1E88E5"
        translucent={true}
      />
      <ScrollView 
        style={containerStyle}
        contentContainerStyle={{ paddingBottom: 80 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={{ 
          backgroundColor: '#1E88E5', 
          paddingTop: 15, 
          paddingBottom: 25, 
          paddingHorizontal: 20,
          borderBottomLeftRadius: 25,
          borderBottomRightRadius: 25,
          marginBottom: 15,
          marginTop: 5
        }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            
            {/* Profile Picture */}
            <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
              {user?.profilePic ? (
                <Image 
                  source={{ uri: user.profilePic }} 
                  style={{ width: 65, height: 65, borderRadius: 33, borderWidth: 2, borderColor: '#fff' }}
                />
              ) : (
                <View style={{ 
                  width: 65, 
                  height: 65, 
                  borderRadius: 33, 
                  backgroundColor: '#fff', 
                  justifyContent: 'center', 
                  alignItems: 'center',
                  borderWidth: 2,
                  borderColor: '#fff'
                }}>
                  <Text style={{ fontSize: 28, color: '#1E88E5', fontWeight: 'bold' }}>
                    {getInitial()}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
            
            {/* Welcome Text */}
            <View style={{ marginLeft: 15, flex: 1 }}>
              <Text style={{ fontSize: 14, color: '#fff', opacity: 0.8 }}>Welcome back,</Text>
              <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#fff' }}>{user?.name || 'Nimra Tariq'}</Text>
              <Text style={{ fontSize: 12, color: '#fff', opacity: 0.7 }}>{user?.email || 'student@riphah.edu.pk'}</Text>
            </View>
            
            {/* Edit Profile Button */}
            <TouchableOpacity 
              onPress={() => navigation.navigate('Profile')}
              style={{ 
                backgroundColor: 'rgba(255,255,255,0.25)', 
                paddingHorizontal: 12,
                paddingVertical: 8, 
                borderRadius: 25,
                flexDirection: 'row',
                alignItems: 'center',
                borderWidth: 1,
                borderColor: 'rgba(255,255,255,0.5)'
              }}
            >
              <Ionicons name="create-outline" size={16} color="#fff" />
              <Text style={{ color: '#fff', fontSize: 12, fontWeight: '500', marginLeft: 5 }}>Edit</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats Cards */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 15, marginBottom: 20 }}>
          <View style={[cardStyle, { flex: 0.48, alignItems: 'center', paddingVertical: 12 }]}>
            <Ionicons name="book-outline" size={28} color="#1E88E5" />
            <Text style={[textStyle, { fontSize: 20, fontWeight: 'bold', marginTop: 5 }]}>{enrolledCourses.length}</Text>
            <Text style={[textStyle, { fontSize: 12, color: '#888' }]}>Courses</Text>
          </View>
          <View style={[cardStyle, { flex: 0.48, alignItems: 'center', paddingVertical: 12 }]}>
            <Ionicons name="calendar-outline" size={28} color="#1E88E5" />
            <Text style={[textStyle, { fontSize: 20, fontWeight: 'bold', marginTop: 5 }]}>{totalCredits}</Text>
            <Text style={[textStyle, { fontSize: 12, color: '#888' }]}>Credits</Text>
          </View>
        </View>

        {/* Upcoming Events */}
        <View style={{ paddingHorizontal: 15 }}>
          <Text style={[textStyle, { fontSize: 18, fontWeight: 'bold', marginBottom: 12 }]}>📅 Upcoming Events</Text>
          {events.map((event) => (
            <View key={event.id} style={[cardStyle, { marginBottom: 12 }]}>
              <Text style={[textStyle, { fontWeight: '600', fontSize: 14 }]}>{event.title}</Text>
              <TouchableOpacity style={{ marginTop: 10, alignSelf: 'flex-start' }} onPress={() => handleViewMore(event)}>
                <Text style={{ color: '#1E88E5', fontSize: 13, fontWeight: '500' }}>View More →</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* ❌ Upcoming Classes REMOVED - YEH DELETE KAR DIYA HAI */}

        {/* Calendar */}
        <View style={{ paddingHorizontal: 15, marginTop: 10 }}>
          <Text style={[textStyle, { fontSize: 18, fontWeight: 'bold', marginBottom: 12 }]}>📆 December 2025</Text>
          <View style={[cardStyle, { padding: 15 }]}>
            <View style={{ flexDirection: 'row', marginBottom: 10 }}>
              {calendarDays.map((day, i) => (
                <Text key={i} style={{ flex: 1, textAlign: 'center', fontWeight: 'bold', color: '#1E88E5', fontSize: 12 }}>{day}</Text>
              ))}
            </View>
            <View style={{ flexDirection: 'row', marginBottom: 8 }}>
              {[1,2,3,4,5,6].map((date, i) => (
                <Text key={i} style={{ flex: 1, textAlign: 'center', paddingVertical: 6, color: textStyle.color, fontSize: 13 }}>{date}</Text>
              ))}
              <Text style={{ flex: 1, textAlign: 'center', paddingVertical: 6, color: '#ccc', fontSize: 13 }}></Text>
            </View>
            <View style={{ flexDirection: 'row', marginBottom: 8 }}>
              {[7,8,9,10,11,12,13].map((date, i) => (
                <Text key={i} style={{ flex: 1, textAlign: 'center', paddingVertical: 6, color: textStyle.color, fontSize: 13 }}>{date}</Text>
              ))}
            </View>
            <View style={{ flexDirection: 'row', marginBottom: 8 }}>
              {[14,15,16,17,18,19,20].map((date, i) => (
                <Text key={i} style={{ flex: 1, textAlign: 'center', paddingVertical: 6, color: textStyle.color, fontSize: 13 }}>{date}</Text>
              ))}
            </View>
            <View style={{ flexDirection: 'row', marginBottom: 8 }}>
              {[21,22,23,24,25,26,27].map((date, i) => (
                <Text key={i} style={{ flex: 1, textAlign: 'center', paddingVertical: 6, color: textStyle.color, fontSize: 13 }}>{date}</Text>
              ))}
            </View>
          </View>
        </View>

        {/* Modal */}
        <Modal animationType="slide" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <View style={{ backgroundColor: theme === 'dark' ? '#2a2a2a' : '#fff', borderRadius: 20, padding: 20, width: '85%', maxHeight: '70%' }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 }}>
                <Text style={[textStyle, { fontSize: 18, fontWeight: 'bold' }]}>Event Details</Text>
                <TouchableOpacity onPress={() => setModalVisible(false)}>
                  <Ionicons name="close" size={24} color={theme === 'dark' ? '#fff' : '#333'} />
                </TouchableOpacity>
              </View>
              <ScrollView>
                <Text style={[textStyle, { fontSize: 16, fontWeight: 'bold', marginBottom: 10 }]}>{selectedEvent?.title}</Text>
                <Text style={[textStyle, { marginTop: 10, lineHeight: 22 }]}>{selectedEvent?.fullDescription}</Text>
              </ScrollView>
              <TouchableOpacity style={[GlobalStyles.button, { marginTop: 20 }]} onPress={() => setModalVisible(false)}>
                <Text style={GlobalStyles.buttonText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

      </ScrollView>
    </View>
  );
}