import {
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
} from 'firebase/auth'
import { auth } from './firebase'

export const loginWithEmail = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    )
    const user = userCredential.user
    return {
      code: 200,
      response: {
        uid: user.uid,
        email: user.email,
      },
    }
  } catch (error: any) {
    let message = 'Login failed'
    let field: 'email' | 'password' | 'root' = 'root'

    switch (error.code) {
      case 'auth/invalid-email':
      case 'auth/user-not-found':
        message = 'Email not found'
        field = 'email'
        break
      case 'auth/wrong-password':
        message = 'Incorrect password'
        field = 'password'
        break
      case 'auth/too-many-requests':
        message = 'Too many login attempts. Please try again later.'
        field = 'root'
        break
      default:
        message = error.message || 'An unknown error occurred.'
    }

    return {
      code: 400,
      error: { field, message },
    }
  }
}

export const loginWithGoogle = async () => {
  const provider = new GoogleAuthProvider()
  try {
    const result = await signInWithPopup(auth, provider)
    const user = result.user

    return {
      code: 200,
      response: {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
      },
    }
  } catch (error: any) {
    console.error('Google Sign-In error:', error)
    return {
      code: 400,
      error: {
        field: 'root',
        message: error.message || 'Google Sign-In failed',
      },
    }
  }
}
