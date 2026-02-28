import { Priority } from '../types';

export const PRIORITY_COLORS: Record<Priority, string> = {
  High:   '#EF4444', // red
  Medium: '#F59E0B', // amber
  Low:    '#22C55E', // green
};

export const PRIORITY_LIGHT: Record<Priority, string> = {
  High:   '#FEE2E2',
  Medium: '#FEF9C3',
  Low:    '#DCFCE7',
};

export const APP_COLORS = {
  primary:      '#6366F1', // indigo
  primaryLight: '#EEF2FF',
  background:   '#F1F5F9',
  card:         '#FFFFFF',
  text:         '#1E293B',
  textMuted:    '#64748B',
  danger:       '#EF4444',
  success:      '#22C55E',
  border:       '#E2E8F0',
};

export const GRADIENT_HEADER = ['#6366F1', '#8B5CF6'] as const;
