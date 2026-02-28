import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import type { FilterType } from '../types';
import { APP_COLORS } from '../utils/colors';

const FILTERS: FilterType[] = ['All', 'Pending', 'Completed'];

interface Props {
  current: FilterType;
  onSelect: (f: FilterType) => void;
}

export default function FilterBar({ current, onSelect }: Props) {
  return (
    <View style={styles.container}>
      {FILTERS.map(f => (
        <TouchableOpacity
          key={f}
          style={[styles.btn, current === f && styles.btnActive]}
          onPress={() => onSelect(f)}>
          <Text style={[styles.text, current === f && styles.textActive]}>
            {f}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingBottom: 12,
    paddingTop: 4,
    borderBottomWidth: 1,
    borderBottomColor: APP_COLORS.border,
    gap: 8,
  },
  btn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: 'center',
    backgroundColor: APP_COLORS.background,
  },
  btnActive: { backgroundColor: APP_COLORS.primary },
  text:      { fontSize: 13, fontWeight: '600', color: APP_COLORS.textMuted },
  textActive: { color: '#fff' },
});
