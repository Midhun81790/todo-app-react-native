import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTasks } from '../contexts/TaskContext';
import { useAuth } from '../contexts/AuthContext';
import TaskCard from '../components/TaskCard';
import FilterBar from '../components/FilterBar';
import { APP_COLORS } from '../utils/colors';
import type { AppStackParamList, Task } from '../types';

type Props = NativeStackScreenProps<AppStackParamList, 'TaskList'>;

export default function TaskListScreen({ navigation }: Props) {
  const { filteredTasks, isLoading, filter, setFilter, removeTask, markCompleted } = useTasks();
  const { user, logout } = useAuth();

  const handleDelete = (task: Task) => {
    Alert.alert('Delete Task', `Delete "${task.title}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => removeTask(task.id),
      },
    ]);
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: logout },
    ]);
  };

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={handleLogout} style={{ marginRight: 4 }}>
          <Text style={{ color: '#fff', fontWeight: '600', fontSize: 14 }}>Logout</Text>
        </TouchableOpacity>
      ),
      headerTitle: `Hi, ${user?.displayName?.split(' ')[0] ?? 'there'} 👋`,
    });
  }, [navigation, user]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={APP_COLORS.primary} />

      {/* Stats bar */}
      <View style={styles.statsRow}>
        <StatChip label="Total"     value={filteredTasks.length} color={APP_COLORS.primary} />
        <StatChip label="Pending"   value={filteredTasks.filter(t => !t.completed).length} color={APP_COLORS.danger} />
        <StatChip label="Done"      value={filteredTasks.filter(t => t.completed).length}  color={APP_COLORS.success} />
      </View>

      {/* Filter bar */}
      <FilterBar current={filter} onSelect={setFilter} />

      {/* Task list */}
      {isLoading ? (
        <ActivityIndicator size="large" color={APP_COLORS.primary} style={{ flex: 1 }} />
      ) : (
        <FlatList
          data={filteredTasks}
          keyExtractor={item => item.id}
          contentContainerStyle={
            filteredTasks.length === 0 ? styles.emptyList : styles.list
          }
          ListEmptyComponent={<EmptyState filter={filter} />}
          renderItem={({ item }) => (
            <TaskCard
              task={item}
              onToggle={completed => markCompleted(item.id, completed)}
              onEdit={() => navigation.navigate('EditTask', { task: item })}
              onDelete={() => handleDelete(item)}
            />
          )}
        />
      )}

      {/* FAB */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddTask')}>
        <Text style={styles.fabIcon}>＋</Text>
      </TouchableOpacity>
    </View>
  );
}

function StatChip({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <View style={[styles.chip, { borderColor: color }]}>
      <Text style={[styles.chipValue, { color }]}>{value}</Text>
      <Text style={styles.chipLabel}>{label}</Text>
    </View>
  );
}

function EmptyState({ filter }: { filter: string }) {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyIcon}>📝</Text>
      <Text style={styles.emptyTitle}>No tasks yet</Text>
      <Text style={styles.emptyText}>
        {filter === 'All'
          ? 'Tap ＋ to add your first task'
          : `No ${filter.toLowerCase()} tasks`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: APP_COLORS.background },
  statsRow:  { flexDirection: 'row', justifyContent: 'space-around', padding: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: APP_COLORS.border },
  chip:      { alignItems: 'center', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 12, borderWidth: 1.5 },
  chipValue: { fontSize: 22, fontWeight: '800' },
  chipLabel: { fontSize: 11, color: APP_COLORS.textMuted, marginTop: 2 },
  list:      { padding: 16, paddingBottom: 90 },
  emptyList: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  empty:     { alignItems: 'center', padding: 40 },
  emptyIcon: { fontSize: 56, marginBottom: 16 },
  emptyTitle:{ fontSize: 22, fontWeight: '700', color: APP_COLORS.text, marginBottom: 8 },
  emptyText: { fontSize: 14, color: APP_COLORS.textMuted, textAlign: 'center' },
  fab: {
    position: 'absolute',
    bottom: 28,
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: APP_COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: APP_COLORS.primary,
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
    elevation: 8,
  },
  fabIcon: { color: '#fff', fontSize: 28, lineHeight: 32 },
});
