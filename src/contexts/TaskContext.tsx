import React, {
  createContext,
  useContext,
  useEffect,
  useReducer,
  ReactNode,
} from 'react';
import {
  addTask,
  updateTask,
  deleteTask,
  toggleTask,
  subscribeToTasks,
} from '../services/taskService';
import { Task, FilterType, Priority } from '../types';
import { useAuth } from './AuthContext';
import { sortTasks } from '../utils/sorting';

// ─── State ────────────────────────────────────────────────────────────────────

interface TaskState {
  tasks: Task[];
  filter: FilterType;
  isLoading: boolean;
}

type TaskAction =
  | { type: 'SET_TASKS'; payload: Task[] }
  | { type: 'SET_FILTER'; payload: FilterType }
  | { type: 'SET_LOADING'; payload: boolean };

function taskReducer(state: TaskState, action: TaskAction): TaskState {
  switch (action.type) {
    case 'SET_TASKS':
      return { ...state, tasks: action.payload };
    case 'SET_FILTER':
      return { ...state, filter: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────

interface TaskContextValue {
  tasks: Task[];
  filteredTasks: Task[];
  filter: FilterType;
  isLoading: boolean;
  setFilter: (f: FilterType) => void;
  createTask: (data: Omit<Task, 'id' | 'userId' | 'createdAt'>) => Promise<void>;
  editTask: (taskId: string, changes: Partial<Omit<Task, 'id' | 'userId'>>) => Promise<void>;
  removeTask: (taskId: string) => Promise<void>;
  markCompleted: (taskId: string, completed: boolean) => Promise<void>;
}

const TaskContext = createContext<TaskContextValue | undefined>(undefined);

// ─── Provider ─────────────────────────────────────────────────────────────────

export function TaskProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [state, dispatch] = useReducer(taskReducer, {
    tasks: [],
    filter: 'All',
    isLoading: false,
  });

  // Real-time listener
  useEffect(() => {
    if (!user) {
      dispatch({ type: 'SET_TASKS', payload: [] });
      return;
    }
    dispatch({ type: 'SET_LOADING', payload: true });
    const unsub = subscribeToTasks(user.uid, tasks => {
      dispatch({ type: 'SET_TASKS', payload: sortTasks(tasks) });
      dispatch({ type: 'SET_LOADING', payload: false });
    });
    return unsub;
  }, [user]);

  // Derived
  const filteredTasks = state.tasks.filter(t => {
    if (state.filter === 'Completed') return t.completed;
    if (state.filter === 'Pending')   return !t.completed;
    return true;
  });

  const createTask = async (data: Omit<Task, 'id' | 'userId' | 'createdAt'>) => {
    if (!user) return;
    await addTask(user.uid, { ...data, createdAt: new Date().toISOString() });
  };

  const editTask = async (
    taskId: string,
    changes: Partial<Omit<Task, 'id' | 'userId'>>,
  ) => {
    if (!user) return;
    await updateTask(user.uid, taskId, changes);
  };

  const removeTask = async (taskId: string) => {
    if (!user) return;
    await deleteTask(user.uid, taskId);
  };

  const markCompleted = async (taskId: string, completed: boolean) => {
    if (!user) return;
    await toggleTask(user.uid, taskId, completed);
  };

  return (
    <TaskContext.Provider
      value={{
        tasks: state.tasks,
        filteredTasks,
        filter: state.filter,
        isLoading: state.isLoading,
        setFilter: f => dispatch({ type: 'SET_FILTER', payload: f }),
        createTask,
        editTask,
        removeTask,
        markCompleted,
      }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks(): TaskContextValue {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTasks must be used inside <TaskProvider>');
  return ctx;
}
