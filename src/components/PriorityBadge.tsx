import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { Priority } from '../types';
import { PRIORITY_COLORS, PRIORITY_LIGHT } from '../utils/colors';

interface Props {
  priority: Priority;
  size?: 'sm' | 'md';
}

const EMOJI: Record<Priority, string> = {
  High:   '🔴',
  Medium: '🟡',
  Low:    '🟢',
};

export default function PriorityBadge({ priority, size = 'sm' }: Props) {
  const isSmall = size === 'sm';
  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: PRIORITY_LIGHT[priority],
          borderColor:     PRIORITY_COLORS[priority],
          paddingVertical:  isSmall ? 3 : 5,
          paddingHorizontal: isSmall ? 8 : 12,
        },
      ]}>
      <Text style={[styles.text, { color: PRIORITY_COLORS[priority], fontSize: isSmall ? 11 : 13 }]}>
        {EMOJI[priority]} {priority}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: 20,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: { fontWeight: '700' },
});
