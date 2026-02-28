import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, View } from 'react-native';

import { useAuth } from '../contexts/AuthContext';
import { TaskProvider } from '../contexts/TaskContext';

import SplashScreen   from '../screens/SplashScreen';
import LoginScreen    from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import TaskListScreen from '../screens/TaskListScreen';
import AddTaskScreen  from '../screens/AddTaskScreen';
import EditTaskScreen from '../screens/EditTaskScreen';

import type {
  RootStackParamList,
  AuthStackParamList,
  AppStackParamList,
} from '../types';

import { APP_COLORS } from '../utils/colors';

const Root = createNativeStackNavigator<RootStackParamList>();
const Auth = createNativeStackNavigator<AuthStackParamList>();
const App  = createNativeStackNavigator<AppStackParamList>();

function AuthStack() {
  return (
    <Auth.Navigator screenOptions={{ headerShown: false }}>
      <Auth.Screen name="Login"    component={LoginScreen}    />
      <Auth.Screen name="Register" component={RegisterScreen} />
    </Auth.Navigator>
  );
}

function AppStack() {
  return (
    <TaskProvider>
      <App.Navigator
        screenOptions={{
          headerStyle:     { backgroundColor: APP_COLORS.primary },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: '700' },
        }}>
        <App.Screen name="TaskList" component={TaskListScreen} options={{ title: 'My Tasks' }} />
        <App.Screen name="AddTask"  component={AddTaskScreen}  options={{ title: 'Add Task'  }} />
        <App.Screen name="EditTask" component={EditTaskScreen} options={{ title: 'Edit Task' }} />
      </App.Navigator>
    </TaskProvider>
  );
}

export default function AppNavigator() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={APP_COLORS.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Root.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <Root.Screen name="App"  component={AppStack}  />
        ) : (
          <Root.Screen name="Auth" component={AuthStack} />
        )}
      </Root.Navigator>
    </NavigationContainer>
  );
}
