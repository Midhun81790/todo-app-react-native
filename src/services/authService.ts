import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import database from '@react-native-firebase/database';
import { User } from '../types';

// ─── Register ────────────────────────────────────────────────────────────────

export async function registerUser(
  name: string,
  email: string,
  password: string,
): Promise<User> {
  const credential = await auth().createUserWithEmailAndPassword(email, password);
  await credential.user.updateProfile({ displayName: name });

  // Seed the user node in Realtime Database
  await database()
    .ref(`users/${credential.user.uid}/profile`)
    .set({
      displayName: name,
      email,
      createdAt: new Date().toISOString(),
    });

  return mapFirebaseUser(credential.user);
}

// ─── Login ────────────────────────────────────────────────────────────────────

export async function loginUser(email: string, password: string): Promise<User> {
  const credential = await auth().signInWithEmailAndPassword(email, password);
  return mapFirebaseUser(credential.user);
}

// ─── Logout ───────────────────────────────────────────────────────────────────

export async function logoutUser(): Promise<void> {
  await auth().signOut();
}

// ─── Auth state observer ──────────────────────────────────────────────────────

export function subscribeToAuthState(callback: (user: User | null) => void) {
  return auth().onAuthStateChanged(firebaseUser => {
    callback(firebaseUser ? mapFirebaseUser(firebaseUser) : null);
  });
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function mapFirebaseUser(u: FirebaseAuthTypes.User): User {
  return {
    uid: u.uid,
    email: u.email,
    displayName: u.displayName,
  };
}
