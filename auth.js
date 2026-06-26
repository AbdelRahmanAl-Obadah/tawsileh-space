// ===================================================
// auth.js - Authentication Module
// ===================================================

import { auth, db } from './Firebaseconfig.js';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  onAuthStateChanged,
  updateProfile,
  deleteUser
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import {
  doc, setDoc, getDoc, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { showToast } from './toast.js';

/** إنشاء مستند المستخدم في Firestore إن لم يكن موجوداً (بعد التسجيل أو جلسات قديمة) */
export async function ensureUserProfile(user) {
  if (!user) return;
  const ref = doc(db, 'users', user.uid);
  const snap = await getDoc(ref);
  if (snap.exists()) return;

  const name = user.displayName || (user.email && user.email.split('@')[0]) || 'مستخدم';
  await setDoc(ref, {
    uid: user.uid,
    name,
    phone: '',
    email: user.email || '',
    nationalId: '',
    gender: 'other',
    role: 'passenger',
    rating: 5,
    totalRatings: 0,
    createdAt: serverTimestamp()
  });
}

// ===== Auth State Observer =====
export function observeAuth(callback) {
  return onAuthStateChanged(auth, async (user) => {
    if (user) {
      try {
        await ensureUserProfile(user);
      } catch (e) {
        console.error('ensureUserProfile:', e);
      }
    }
    callback(user);
  });
}

// ===== Get Current User =====
export function getCurrentUser() {
  return auth.currentUser;
}

// ===== Get User Data from Firestore =====
export async function getUserData(uid) {
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (snap.exists()) return { id: snap.id, ...snap.data() };
    return null;
  } catch (e) {
    console.error('getUserData error:', e);
    return null;
  }
}

// ===== Register =====
export async function register({ name, phone, email, password, gender, role, nationalId }) {
  let cred = null;
  try {
    cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: name });

    await setDoc(doc(db, 'users', cred.user.uid), {
      uid: cred.user.uid,
      name,
      phone,
      email,
      nationalId,
      gender,
      role,
      rating: 5,
      totalRatings: 0,
      createdAt: serverTimestamp()
    });

    showToast('تم إنشاء حسابك بنجاح', 'success');
    return { success: true, user: cred.user };
  } catch (e) {
    if (cred?.user) {
      try {
        await deleteUser(cred.user);
      } catch (_) {
        /* ignore */
      }
    }
    const msg = e.code?.startsWith('auth/') ? getAuthError(e.code) : (e.message || 'تعذر حفظ بيانات المستخدم');
    showToast(msg, 'error');
    return { success: false, error: e.code || 'unknown' };
  }
}

// ===== Login =====
export async function login({ email, password }) {
  try {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    showToast('مرحباً بك', 'success');
    return { success: true, user: cred.user };
  } catch (e) {
    const msg = getAuthError(e.code);
    showToast(msg, 'error');
    return { success: false, error: e.code };
  }
}

// ===== Logout =====
export async function logout() {
  try {
    await signOut(auth);
    showToast('تم تسجيل الخروج', 'info');
    window.location.href = 'index.html';
  } catch (e) {
    showToast('حدث خطأ أثناء تسجيل الخروج', 'error');
  }
}

// ===== Reset Password =====
export async function resetPassword(email) {
  try {
    await sendPasswordResetEmail(auth, email);
    showToast('تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك', 'success');
    return { success: true };
  } catch (e) {
    showToast(getAuthError(e.code), 'error');
    return { success: false };
  }
}

function getAuthError(code) {
  const errors = {
    'auth/email-already-in-use': 'البريد الإلكتروني مستخدم بالفعل',
    'auth/invalid-email': 'البريد الإلكتروني غير صالح',
    'auth/weak-password': 'كلمة المرور ضعيفة، استخدم 8 أحرف على الأقل مع أرقام',
    'auth/user-not-found': 'لا يوجد حساب بهذا البريد الإلكتروني',
    'auth/wrong-password': 'كلمة المرور غير صحيحة',
    'auth/too-many-requests': 'تم تجاوز عدد المحاولات، حاول لاحقاً',
    'auth/network-request-failed': 'خطأ في الاتصال بالإنترنت',
    'auth/invalid-credential': 'البريد أو كلمة المرور غير صحيحة',
  };
  return errors[code] || 'حدث خطأ، يرجى المحاولة مرة أخرى';
}

// ===== Require Auth Guard =====
export async function requireAuth(redirectTo = 'login.html') {
  return new Promise((resolve) => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      unsub();
      if (!user) {
        window.location.href = redirectTo;
        resolve(null);
      } else {
        try {
          await ensureUserProfile(user);
        } catch (e) {
          console.error(e);
        }
        resolve(user);
      }
    });
  });
}

// ===== Require Admin Guard =====
export async function requireAdmin() {
  const user = await requireAuth();
  if (!user) return null;
  const data = await getUserData(user.uid);
  if (!data || data.role !== 'admin') {
    window.location.href = 'index.html';
    return null;
  }
  return { user, data };
}
