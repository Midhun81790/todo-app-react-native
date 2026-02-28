import { Task, Priority } from '../types';

const PRIORITY_ORDER: Record<Priority, number> = {
  High:   1,
  Medium: 2,
  Low:    3,
};

/**
 * Primary sort:   Priority  (High → Medium → Low)
 * Secondary sort: Deadline  (earliest first)
 * Tertiary sort:  CreatedAt (earliest first)
 * Completed tasks are pushed to the bottom.
 */
export function sortTasks(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    // Completed tasks go to the bottom
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1;
    }

    // Priority
    if (a.priority !== b.priority) {
      return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
    }

    // Deadline
    const deadlineDiff =
      new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    if (deadlineDiff !== 0) return deadlineDiff;

    // Created time
    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
  });
}
