// ===================================================
// notifications.js - Notifications Service
// ===================================================

import { db, messaging } from './Firebaseconfig.js';
import {
  collection, doc, addDoc, getDocs, updateDoc,
  query, where, orderBy, onSnapshot, writeBatch,
  serverTimestamp, limit
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getToken, onMessage } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging.js";

const NOTIF_COL = 'notifications';
const VAPID_KEY = 'BHq9FHhJDzluAitVwrfcYc_X-Tgl8s9GV9-cIlPSA3A4-RxEKaN-aNFlqWfmpOryUdtwNwXoaAfHCBPV1Z0fXQw'; // من Firebase Console

// ===== Create Notification =====
export async function createNotification({ userId, title, body, rideId = '', type = '' }) {
  try {
    await addDoc(collection(db, NOTIF_COL), {
      userId,
      title,
      body,
      rideId,
      type,
      read: false,
      createdAt: serverTimestamp()
    });
  } catch (e) {
    console.error('createNotification error:', e);
  }
}

// ===== Get User Notifications =====
export async function getUserNotifications(userId) {
  try {
    const q = query(
      collection(db, NOTIF_COL),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc'),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (e) {
    return [];
  }
}

// ===== Listen to Notifications =====
export function listenToNotifications(userId, callback) {
  const q = query(
    collection(db, NOTIF_COL),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc'),
    limit(30)
  );
  return onSnapshot(q, (snap) => {
    const notifs = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    callback(notifs);
  });
}

// ===== Mark as Read =====
export async function markAsRead(notifId) {
  try {
    await updateDoc(doc(db, NOTIF_COL, notifId), { read: true });
  } catch (e) {
    console.error('markAsRead error:', e);
  }
}

// ===== Mark All as Read =====
export async function markAllAsRead(userId) {
  try {
    const q = query(
      collection(db, NOTIF_COL),
      where('userId', '==', userId),
      where('read', '==', false)
    );
    const snap = await getDocs(q);
    const batch = writeBatch(db);
    snap.docs.forEach(d => batch.update(d.ref, { read: true }));
    await batch.commit();
  } catch (e) {
    console.error('markAllAsRead error:', e);
  }
}

// ===== Unread Count =====
export function listenToUnreadCount(userId, callback) {
  const q = query(
    collection(db, NOTIF_COL),
    where('userId', '==', userId),
    where('read', '==', false)
  );
  return onSnapshot(q, (snap) => callback(snap.size));
}

// ===== Request FCM Permission =====
export async function requestNotificationPermission() {
  if (!messaging) return null;
  try {
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') return null;

    const token = await getToken(messaging, { vapidKey: VAPID_KEY });
    return token;
  } catch (e) {
    console.warn('FCM permission error:', e);
    return null;
  }
}

// ===== Listen to Foreground Messages =====
export function listenToForegroundMessages(callback) {
  if (!messaging) return;
  onMessage(messaging, (payload) => {
    callback(payload);
  });
}

// ===== Notification Time Formatter =====
export function formatNotifTime(timestamp) {
  if (!timestamp) return '';
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  const now = new Date();
  const diff = Math.floor((now - date) / 1000);

  if (diff < 60) return 'الآن';
  if (diff < 3600) return `منذ ${Math.floor(diff / 60)} دقيقة`;
  if (diff < 86400) return `منذ ${Math.floor(diff / 3600)} ساعة`;
  return `منذ ${Math.floor(diff / 86400)} يوم`;
}
