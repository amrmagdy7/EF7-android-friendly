import { Capacitor } from '@capacitor/core';
import { GoogleAuth } from '@southdevs/capacitor-google-auth';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup, signInWithCredential, GoogleAuthProvider, signOut } from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

const isNative = Capacitor.isNativePlatform();
const webClientId = firebaseConfig.googleWebClientId || '';

let initialized = false;

async function ensureInitialized() {
  if (!initialized && isNative) {
    if (!webClientId) {
      throw new Error('Missing googleWebClientId in firebase-applet-config.json');
    }
    await GoogleAuth.initialize({
      clientId: webClientId,
      scopes: ['profile', 'email'],
    });
    initialized = true;
  }
}

export async function signInWithGoogle() {
  if (isNative) {
    await ensureInitialized();
    let googleUser;
    try {
      googleUser = await GoogleAuth.signIn({ scopes: ['profile', 'email'] });
    } catch (err: any) {
      const code = err?.code ? ` (status code: ${err.code})` : '';
      throw new Error(`Google sign-in failed${code}: ${err?.message || err}`);
    }
    const idToken = googleUser.authentication?.idToken;
    if (!idToken) {
      throw new Error('Google sign-in returned no ID token');
    }
    try {
      const credential = GoogleAuthProvider.credential(idToken);
      return await signInWithCredential(auth, credential);
    } catch (err: any) {
      throw new Error(`Firebase auth failed: ${err?.message || err}`);
    }
  } else {
    return signInWithPopup(auth, googleProvider);
  }
}

export function signOutUser() {
  if (isNative) {
    GoogleAuth.signOut().catch(() => {});
  }
  return signOut(auth);
}

export { onAuthStateChanged } from 'firebase/auth';
export { auth };
