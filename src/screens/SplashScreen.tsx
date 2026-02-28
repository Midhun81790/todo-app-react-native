import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { APP_COLORS } from '../utils/colors';

export default function SplashScreen() {
  return (
    <LinearGradient colors={['#6366F1', '#8B5CF6']} style={styles.container}>
      <Text style={styles.logo}>✅</Text>
      <Text style={styles.title}>TodoApp</Text>
      <ActivityIndicator color="#fff" style={{ marginTop: 40 }} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  logo:      { fontSize: 64, marginBottom: 12 },
  title:     { fontSize: 32, fontWeight: '800', color: '#fff' },
});
