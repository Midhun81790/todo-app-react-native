# ? Auth Todo App — Extended TypeScript Edition

A **React Native + TypeScript** To-Do application with **Firebase Authentication** and **Realtime Database**, extended with full task management, sorting, filtering, priority UI, and a modern design.

---

## ?? Features

| Feature | Notes |
|---|---|
| ?? User Registration | Email & password via Firebase Auth |
| ?? Login / Logout | Auto-redirect if session exists |
| ? Add Task | Title, description, deadline, priority |
| ?? Edit Task | Full inline editing |
| ? Mark Completed | Checkbox toggle with real-time sync |
| ??? Delete Task | Confirmation alert + Firebase delete |
| ?? Deadline Picker | Native DateTimePicker |
| ?? Priority | High ?? / Medium ?? / Low ?? with colour badges |
| ?? Sorting | Priority ? Deadline ? Created time |
| ?? Filtering | All / Pending / Completed |
| ? Real-time Sync | Firebase onValue listener |
| ?? Modern UI | Gradient backgrounds, rounded cards, shadows |
| ?? Overdue indicator | Highlighted tasks past their deadline |

---

## ?? Project Structure

```
src/
+-- types/         TypeScript interfaces (Task, User, nav params)
+-- services/
¦   +-- firebase.ts       Firebase app initialisation
¦   +-- authService.ts    register / login / logout
¦   +-- taskService.ts    CRUD + real-time subscription
+-- contexts/
¦   +-- AuthContext.tsx   Auth state + hooks
¦   +-- TaskContext.tsx   Task state + hooks (useReducer)
+-- navigation/
¦   +-- AppNavigator.tsx  Root / Auth / App stack navigator
+-- screens/
¦   +-- LoginScreen.tsx
¦   +-- RegisterScreen.tsx
¦   +-- TaskListScreen.tsx
¦   +-- AddTaskScreen.tsx
¦   +-- EditTaskScreen.tsx
+-- components/
¦   +-- TaskCard.tsx      Priority-coloured card with actions
¦   +-- FilterBar.tsx     All / Pending / Completed tabs
¦   +-- PriorityBadge.tsx Colour-coded priority pill
+-- utils/
    +-- sorting.ts        Sort by priority ? deadline ? created
    +-- colors.ts         Centralised colour tokens
```

---

## ?? Firebase Setup

1. Go to https://console.firebase.google.com
2. Create a project and add an Android app (package: com.authtodoapp)
3. Enable Authentication ? Email/Password
4. Enable Realtime Database ? Start in test mode
5. Paste your config into src/services/firebase.ts

### Database Rules

```json
{
  "rules": {
    "users": {
      "$uid": {
        ".read":  "auth != null && auth.uid === $uid",
        ".write": "auth != null && auth.uid === $uid"
      }
    }
  }
}
```

---

## ??? Installation

```bash
npm install --legacy-peer-deps
cd ios && pod install && cd .. # iOS only
npm run android
```

---

## Assignment Checklist

- User Registration ?
- Login / Auto-redirect ?
- Add Task (title, desc, deadline, priority) ?
- Mark Completed ?
- Delete Task ?
- Edit Task ?
- Date & Deadline ?
- Priority colour coding ?
- Sorting ?
- Filtering ?
- TypeScript ?
- Firebase Auth + Realtime DB ?
- Modern UI ?
- Per-user data isolation ?
- Real-time sync ?
- State management (Context + useReducer) ?
