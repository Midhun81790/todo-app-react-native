import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTasks } from '../contexts/TaskContext';
import { APP_COLORS, PRIORITY_COLORS, PRIORITY_LIGHT } from '../utils/colors';
import type { AppStackParamList, Priority } from '../types';

type Props = NativeStackScreenProps<AppStackParamList, 'AddTask'>;

const PRIORITIES: Priority[] = ['High', 'Medium', 'Low'];

export default function AddTaskScreen({ navigation }: Props) {
  const { createTask } = useTasks();

  const [title,       setTitle]       = useState('');
  const [description, setDescription] = useState('');
  const [priority,    setPriority]    = useState<Priority>('Medium');
  const [deadline,    setDeadline]    = useState(new Date(Date.now() + 86400000)); // tomorrow
  const [showPicker,  setShowPicker]  = useState(false);
  const [loading,     setLoading]     = useState(false);

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Validation', 'Title is required.');
      return;
    }
    try {
      setLoading(true);
      await createTask({
        title:       title.trim(),
        description: description.trim(),
        priority,
        deadline:    deadline.toISOString(),
        completed:   false,
      });
      navigation.goBack();
    } catch (err: any) {
      Alert.alert('Error', err.message ?? 'Could not save task.');
    } finally {
      setLoading(false);
    }
  };

  const onDateChange = (_: DateTimePickerEvent, date?: Date) => {
    setShowPicker(false);
    if (date) setDeadline(date);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.flex}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">

        {/* Title */}
        <Text style={styles.label}>Title *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Finish assignment"
          placeholderTextColor="#94a3b8"
          value={title}
          onChangeText={setTitle}
          maxLength={100}
        />

        {/* Description */}
        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, styles.multiline]}
          placeholder="Add details about this task…"
          placeholderTextColor="#94a3b8"
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />

        {/* Priority */}
        <Text style={styles.label}>Priority</Text>
        <View style={styles.priorityRow}>
          {PRIORITIES.map(p => (
            <TouchableOpacity
              key={p}
              style={[
                styles.priorityBtn,
                {
                  backgroundColor: priority === p ? PRIORITY_COLORS[p] : PRIORITY_LIGHT[p],
                  borderColor: PRIORITY_COLORS[p],
                },
              ]}
              onPress={() => setPriority(p)}>
              <Text
                style={[
                  styles.priorityBtnText,
                  { color: priority === p ? '#fff' : PRIORITY_COLORS[p] },
                ]}>
                {p === 'High' ? '🔴' : p === 'Medium' ? '🟡' : '🟢'} {p}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Deadline */}
        <Text style={styles.label}>Deadline</Text>
        <TouchableOpacity
          style={styles.dateBtn}
          onPress={() => setShowPicker(true)}>
          <Text style={styles.dateBtnText}>
            📅  {deadline.toLocaleDateString(undefined, {
              weekday: 'short', year: 'numeric', month: 'short', day: 'numeric',
            })}
          </Text>
        </TouchableOpacity>

        {showPicker && (
          <DateTimePicker
            value={deadline}
            mode="date"
            minimumDate={new Date()}
            display="default"
            onChange={onDateChange}
          />
        )}

        {/* Save button */}
        <TouchableOpacity
          style={[styles.saveBtn, loading && styles.btnDisabled]}
          onPress={handleSave}
          disabled={loading}>
          {loading
            ? <ActivityIndicator color="#fff" />
            : <Text style={styles.saveBtnText}>Save Task</Text>
          }
        </TouchableOpacity>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex:      { flex: 1, backgroundColor: APP_COLORS.background },
  container: { padding: 20, paddingBottom: 40 },
  label:     { fontSize: 13, fontWeight: '700', color: APP_COLORS.textMuted, marginBottom: 8, marginTop: 16, textTransform: 'uppercase', letterSpacing: 0.5 },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: APP_COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: APP_COLORS.text,
  },
  multiline:   { height: 100 },
  priorityRow: { flexDirection: 'row', gap: 10 },
  priorityBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: 'center',
  },
  priorityBtnText: { fontWeight: '700', fontSize: 13 },
  dateBtn: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: APP_COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  dateBtnText: { fontSize: 15, color: APP_COLORS.text },
  saveBtn: {
    backgroundColor: APP_COLORS.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 32,
    shadowColor: APP_COLORS.primary,
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 4,
  },
  btnDisabled:  { opacity: 0.6 },
  saveBtnText:  { color: '#fff', fontSize: 16, fontWeight: '700' },
});
