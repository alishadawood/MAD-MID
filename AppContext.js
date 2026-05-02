import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('light');
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [totalCredits, setTotalCredits] = useState(0);

  useEffect(() => {
    loadTheme();
    loadUser();
  }, []);

  useEffect(() => {
    if (user) {
      loadEnrolledCoursesForUser(user.email);
    } else {
      setEnrolledCourses([]);
      setTotalCredits(0);
    }
  }, [user]);

  const loadTheme = async () => {
    const savedTheme = await AsyncStorage.getItem('theme');
    if (savedTheme) setTheme(savedTheme);
  };

  const loadUser = async () => {
    const savedUser = await AsyncStorage.getItem('user');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
    }
  };

  const loadEnrolledCoursesForUser = async (email) => {
    const savedCourses = await AsyncStorage.getItem(`enrolledCourses_${email}`);
    if (savedCourses) {
      const courses = JSON.parse(savedCourses);
      setEnrolledCourses(courses);
      const credits = courses.reduce((sum, c) => sum + (c.credits || 3), 0);
      setTotalCredits(credits);
    } else {
      setEnrolledCourses([]);
      setTotalCredits(0);
    }
  };

  const toggleTheme = async () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    await AsyncStorage.setItem('theme', newTheme);
  };

  const enrollCourse = async (course) => {
    if (!user) return;
    const updatedCourses = [...enrolledCourses, course];
    setEnrolledCourses(updatedCourses);
    const newCredits = totalCredits + (course.credits || 3);
    setTotalCredits(newCredits);
    await AsyncStorage.setItem(`enrolledCourses_${user.email}`, JSON.stringify(updatedCourses));
    const updatedUser = { ...user, enrolledCoursesCount: updatedCourses.length, totalCredits: newCredits };
    setUser(updatedUser);
    await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
  };

  const withdrawCourse = async (courseId) => {
    if (!user) return;
    const course = enrolledCourses.find(c => c.id === courseId);
    const updatedCourses = enrolledCourses.filter(c => c.id !== courseId);
    setEnrolledCourses(updatedCourses);
    const newCredits = totalCredits - (course?.credits || 3);
    setTotalCredits(newCredits);
    await AsyncStorage.setItem(`enrolledCourses_${user.email}`, JSON.stringify(updatedCourses));
    const updatedUser = { ...user, enrolledCoursesCount: updatedCourses.length, totalCredits: newCredits };
    setUser(updatedUser);
    await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
  };

  const loginUser = async (userData) => {
    setUser(userData);
    await AsyncStorage.setItem('user', JSON.stringify(userData));
  };

  const logoutUser = async () => {
    setUser(null);
    setEnrolledCourses([]);
    setTotalCredits(0);
  };

  const updateProfilePicture = async (imageUrl) => {
    const updatedUser = { ...user, profilePic: imageUrl };
    setUser(updatedUser);
    await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
  };

  const updateUserInfo = async (updatedData) => {
    const updatedUser = { ...user, ...updatedData };
    setUser(updatedUser);
    await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
  };

  return (
    <AppContext.Provider value={{
      user, setUser, theme, toggleTheme,
      enrolledCourses, totalCredits,
      enrollCourse, withdrawCourse, loginUser, logoutUser,
      updateProfilePicture, updateUserInfo
    }}>
      {children}
    </AppContext.Provider>
  );
};