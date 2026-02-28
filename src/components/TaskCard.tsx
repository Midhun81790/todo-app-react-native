import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
} from 'react-native';
import { Task } from '../types';
import { APP_COLORS, PRIORITY_COLORS, PRIORITY_LIGHT } from '../utils/colors';
import PriorityBadge from './PriorityBadge';

interface Props {
  task: Task;
  onToggle: (completed: boolean) => void;
  onEdit: () => void;
  onDelete: () => void;
}

export default function TaskCard({ task, onToggle, onEdit, onDelete }: Props) {
  const priorityColor = PRIORITY_COLORS[task.priority];
  const isOverdue =
    !task.completed && new Date(task.deadline) < new Date();

  const deadlineLabel = new Date(task.deadline).toLocaleDateString(undefined, {
    month: 'short', day: 'numeric', year: 'numeric',
  });

  return (
    <View
      style={[
        styles.card,
        { borderLeftColor: priorityColor },
        task.completed && styles.cardCompleted,
      ]}>

      {/* Checkbox + Title row */}
      <View style={styles.row}>
        <Pressable
          onPress={() => onToggle(!task.completed)}
          style={[styles.checkbox, task.completed && { backgroundColor: APP_COLORS.success, borderColor: APP_COLORS.success }]}>
          {task.completed && <Text style={styles.checkmark}>✓</Text>}
        </Pressable>

        <View style={styles.textBlock}>
          <Text
            style={[styles.title, task.completed && styles.titleDone]}
            numberOfLines={2}>
            {task.title}
          </Text>
          {!!task.description && (
            <Text style={styles.description} numberOfLines={2}>
              {task.description}
            </Text>
          )}
        </View>

        <PriorityBadge priority={task.priority} />
      </View>

      {/* Meta row */}
      <View style={styles.meta}>
        <Text style={[styles.deadline, isOverdue && styles.overdue]}>
          {isOverdue ? '⚠️ ' : '📅 '}
          {deadlineLabel}
          {isOverdue ? ' — Overdue' : ''}
        </Text>

        <View style={styles.actions}>
          <TouchableOpacity onPress={onEdit} style={styles.actionBtn}>
            <Text style={styles.editIcon}>✏️</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onDelete} style={[styles.actionBtn, styles.deleteBtn]}>
            <Text style={styles.deleteIcon}>🗑️</Text>
          </TouchableOpacity>
        </View>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderLeftWidth: 5,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 3,
  },
  cardCompleted: { opacity: 0.6 },
  row:       { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: APP_COLORS.border,
    marginRight: 12,
    marginTop: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmark:   { color: '#fff', fontSize: 14, fontWeight: '800' },
  textBlock:   { flex: 1, marginRight: 8 },
  title:       { fontSize: 16, fontWeight: '700', color: APP_COLORS.text, lineHeight: 22 },
  titleDone:   { textDecorationLine: 'line-through', color: APP_COLORS.textMuted },
  description: { fontSize: 13, color: APP_COLORS.textMuted, marginTop: 4, lineHeight: 18 },
  meta:        { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  deadline:    { fontSize: 12, color: APP_COLORS.textMuted },
  overdue:     { color: APP_COLORS.danger, fontWeight: '600' },
  actions:     { flexDirection: 'row', gap: 6 },
  actionBtn:   { padding: 6 },
  editIcon:    { fontSize: 16 },
  deleteBtn:   {},
  deleteIcon:  { fontSize: 16 },
});
