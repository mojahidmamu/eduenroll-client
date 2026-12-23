import { auth } from "@/lib/firebase";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
  signOut,
  type User as FirebaseUser,
} from "firebase/auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function syncWithBackend(firebaseUser: FirebaseUser) {
  if (!API_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured.");
  }

  const idToken = await firebaseUser.getIdToken(true);

  const response = await fetch(`${API_URL}/api/auth/me`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Backend authentication failed.");
  }

  return result.data.user;
}

export async function registerUser(
  name: string,
  email: string,
  password: string,
) {
  const credential = await createUserWithEmailAndPassword(
    auth,
    email,
    password,
  );

  await updateProfile(credential.user, {
    displayName: name,
  });

  return await syncWithBackend(credential.user);
}

export async function loginUser(email: string, password: string) {
  const credential = await signInWithEmailAndPassword(auth, email, password);

  return await syncWithBackend(credential.user);
}

export async function loginWithGoogle() {
  const provider = new GoogleAuthProvider();

  provider.setCustomParameters({
    prompt: "select_account",
  });

  const credential = await signInWithPopup(auth, provider);

  console.log("Google Firebase login successful:", {
    uid: credential.user.uid,
    email: credential.user.email,
    provider: credential.providerId,
  });

  return await syncWithBackend(credential.user);
}

export async function logoutUser() {
  await signOut(auth);
}
