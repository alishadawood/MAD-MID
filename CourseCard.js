import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GlobalStyles } from '../styles/GlobalStyles';

export default function CourseCard({ course, theme, onPress, showArrow = true }) {
  const cardStyle = theme === 'dark' ? GlobalStyles.cardDark : GlobalStyles.card;
  const textStyle = theme === 'dark' ? GlobalStyles.textDark : GlobalStyles.text;
  
  return (
    <TouchableOpacity style={[cardStyle, { marginHorizontal: 0, marginVertical: 8, borderRadius: 12, padding: 15 }]} onPress={() => onPress(course)} activeOpacity={0.7}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View style={{ flex: 1 }}>
          <Text style={[textStyle, { fontWeight: 'bold', fontSize: 16 }]}>{course.name}</Text>
          <Text style={{ color: theme === 'dark' ? '#aaa' : '#666', marginTop: 5 }}>
            <Ionicons name="time-outline" size={14} color={theme === 'dark' ? '#aaa' : '#666'} /> {course.timing}
          </Text>
          {course.code && <Text style={{ color: theme === 'dark' ? '#888' : '#999', fontSize: 12, marginTop: 3 }}>{course.code}</Text>}
        </View>
        {showArrow && <Ionicons name="chevron-forward" size={24} color="#1E88E5" />}
      </View>
    </TouchableOpacity>
  );
}