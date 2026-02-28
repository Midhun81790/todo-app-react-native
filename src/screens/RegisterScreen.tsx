import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAuth } from '../contexts/AuthContext';
import { APP_COLORS } from '../utils/colors';
import type { AuthStackParamList } from '../types';
import LinearGradient from 'react-native-linear-gradient';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export default function RegisterScreen({ navigation }: Props) {
  const { register } = useAuth();
  const [name,     setName]     = useState('');
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [confirm,  setConfirm]  = useState('');
  const [loading,  setLoading]  = useState(false);

  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }
    if (password !== confirm) {
      Alert.alert('Error', 'Passwords do not match.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters.');
      return;
    }
    try {
      setLoading(true);
      await register(name.trim(), email.trim(), password);
    } catch (err: any) {
      Alert.alert('Registration Failed', err.message ?? 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={['#6366F1', '#8B5CF6']} style={styles.gradient}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}>
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">

          <Text style={styles.logo}>✅ TodoApp</Text>
          <Text style={styles.subtitle}>Create a new account</Text>

          <View style={styles.card}>
            {[
              { label: 'Full Name',        value: name,     setter: setName,     placeholder: 'John Doe',           secure: false, type: 'default'      as const },
              { label: 'Email',            value: email,    setter: setEmail,    placeholder: 'you@example.com',   secure: false, type: 'email-address' as const },
              { label: 'Password',         value: password, setter: setPassword, placeholder: '••••••••',          secure: true,  type: 'default'       as const },
              { label: 'Confirm Password', value: confirm,  setter: setConfirm,  placeholder: '••••••••',          secure: true,  type: 'default'       as const },
            ].map(field => (
              <View key={field.label}>
                <Text style={styles.label}>{field.label}</Text>
                <TextInput
                  style={styles.input}
                  placeholder={field.placeholder}
                  placeholderTextColor="#94a3b8"
                  value={field.value}
                  onChangeText={field.setter}
                  secureTextEntry={field.secure}
                  keyboardType={field.type}
                  autoCapitalize={field.type === 'email-address' ? 'none' : 'words'}
                />
              </View>
            ))}

            <TouchableOpacity
              style={[styles.btn, loading && styles.btnDisabled]}
              onPress={handleRegister}
              disabled={loading}>
              {loading
                ? <ActivityIndicator color="#fff" />
                : <Text style={styles.btnText}>Create Account</Text>
              }
            </TouchableOpacity>

            <TouchableOpacity style={styles.link} onPress={() => navigation.goBack()}>
              <Text style={styles.linkText}>
                Already have an account?{' '}
                <Text style={styles.linkBold}>Sign In</Text>
              </Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient:  { flex: 1 },
  flex:      { flex: 1 },
  container: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  logo:      { fontSize: 34, fontWeight: '800', color: '#fff', textAlign: 'center', marginBottom: 6 },
  subtitle:  { fontSize: 16, color: '#c7d2fe', textAlign: 'center', marginBottom: 32 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 8,
  },
  label:       { fontSize: 13, fontWeight: '600', color: APP_COLORS.textMuted, marginBottom: 6 },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: APP_COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: APP_COLORS.text,
    marginBottom: 16,
  },
  btn:         { backgroundColor: APP_COLORS.primary, borderRadius: 12, paddingVertical: 14, alignItems: 'center', marginTop: 4 },
  btnDisabled: { opacity: 0.6 },
  btnText:     { color: '#fff', fontSize: 16, fontWeight: '700' },
  link:        { marginTop: 20, alignItems: 'center' },
  linkText:    { color: APP_COLORS.textMuted, fontSize: 14 },
  linkBold:    { color: APP_COLORS.primary, fontWeight: '700' },
});
