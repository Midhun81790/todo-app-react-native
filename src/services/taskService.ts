import database from '@react-native-firebase/database';
import { Task } from '../types';

// ─── Path helpers ─────────────────────────────────────────────────────────────

const tasksRef = (userId: string) =>
  database().ref(`users/${userId}/tasks`);

const taskRef = (userId: string, taskId: string) =>
  database().ref(`users/${userId}/tasks/${taskId}`);

// ─── CRUD ─────────────────────────────────────────────────────────────────────

export async function addTask(
  userId: string,
  data: Omit<Task, 'id' | 'userId'>,
): Promise<Task> {
  const newRef = tasksRef(userId).push();
  const task: Task = {
    ...data,
    id: newRef.key as string,
    userId,
  };
  await newRef.set(task);
  return task;
}

export async function updateTask(
  userId: string,
  taskId: string,
  changes: Partial<Omit<Task, 'id' | 'userId'>>,
): Promise<void> {
  await taskRef(userId, taskId).update(changes);
}

export async function deleteTask(userId: string, taskId: string): Promise<void> {
  await taskRef(userId, taskId).remove();
}

export async function toggleTask(
  userId: string,
  taskId: string,
  completed: boolean,
): Promise<void> {
  await taskRef(userId, taskId).update({ completed });
}

/**
 * Subscribe to real-time task updates. Returns the unsubscribe function.
 */
export function subscribeToTasks(
  userId: string,
  callback: (tasks: Task[]) => void,
): () => void {
  const ref = tasksRef(userId);
  const handler = ref.on('value', snap => {
    if (!snap || !snap.exists()) {
      callback([]);
      return;
    }
    const val = snap.val() as Record<string, Task>;
    callback(Object.values(val));
  });
  // Return unsubscribe
  return () => ref.off('value', handler);
}
