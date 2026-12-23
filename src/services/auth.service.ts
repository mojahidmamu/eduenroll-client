import { auth } from "@/lib/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
  signOut,
} from "firebase/auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function syncWithBackend() {
  const currentUser = auth.currentUser;

  if (!currentUser) {
    throw new Error("No authenticated Firebase user.");
  }

  const idToken = await currentUser.getIdToken(true);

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

// export async function registerUser(
//   name: string,
//   email: string,
//   password: string,
// ) {
//   const credential = await createUserWithEmailAndPassword(
//     auth,
//     email,
//     password,
//   );

//   await updateProfile(credential.user, {
//     displayName: name,
//   });

//   const user = await syncWithBackend();

//   return user;
// }

export async function loginUser(email: string, password: string) {
  await signInWithEmailAndPassword(auth, email, password);

  return await syncWithBackend();
}

export async function loginWithGoogle() {
  const provider = new GoogleAuthProvider();

  await signInWithPopup(auth, provider);

  return await syncWithBackend();
}

export async function logoutUser() {
  await signOut(auth);
}
