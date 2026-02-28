// ============================================================
// Core Domain Types
// ============================================================

export type Priority = 'Low' | 'Medium' | 'High';

export interface Task {
  id: string;
  title: string;
  description: string;
  createdAt: string;   // ISO string
  deadline: string;    // ISO string
  priority: Priority;
  completed: boolean;
  userId: string;
}

export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
}

// ============================================================
// Navigation Types
// ============================================================

export type RootStackParamList = {
  Splash: undefined;
  Auth: undefined;
  App: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type AppStackParamList = {
  TaskList: undefined;
  AddTask: undefined;
  EditTask: { task: Task };
};

// ============================================================
// Filter / Sort
// ============================================================

export type FilterType = 'All' | 'Pending' | 'Completed';

export type SortField = 'priority' | 'deadline' | 'createdAt';

export interface SortOption {
  field: SortField;
  direction: 'asc' | 'desc';
}
