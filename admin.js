// ===================================================
// admin.js - Admin Dashboard Service
// ===================================================

import { db } from './Firebaseconfig.js';
import {
  collection, getDocs, query, where, orderBy,
  limit, startAfter, doc, updateDoc, deleteDoc, getCountFromServer,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { showToast } from './toast.js';

// ===== Dashboard Stats =====
export async function getDashboardStats() {
  const out = {
    totalUsers: 0,
    totalRides: 0,
    activeRides: 0,
    completedRides: 0,
    totalDrivers: 0
  };
  const safeCount = async (q) => {
    try {
      const snap = await getCountFromServer(q);
      return snap.data().count;
    } catch (e) {
      console.warn('getDashboardStats partial:', e.code || e.message);
      return 0;
    }
  };
  out.totalUsers = await safeCount(collection(db, 'users'));
  out.totalRides = await safeCount(collection(db, 'rides'));
  out.activeRides = await safeCount(
    query(collection(db, 'rides'), where('status', 'in', ['open', 'accepted', 'in_progress']))
  );
  out.completedRides = await safeCount(
    query(collection(db, 'rides'), where('status', '==', 'completed'))
  );
  out.totalDrivers = await safeCount(
    query(collection(db, 'users'), where('role', '==', 'driver'))
  );
  return out;
}

// ===== Get All Users =====
export async function getAllUsers(pageSize = 20, lastDoc = null) {
  try {
    let q = query(collection(db, 'users'), orderBy('createdAt', 'desc'), limit(pageSize));
    if (lastDoc) q = query(q, startAfter(lastDoc));

    const snap = await getDocs(q);
    return {
      users: snap.docs.map(d => ({ id: d.id, ...d.data() })),
      lastVisible: snap.docs[snap.docs.length - 1] || null
    };
  } catch (e) {
    return { users: [], lastVisible: null };
  }
}

// ===== Get All Rides =====
export async function getAllRides(statusFilter = 'all', pageSize = 20) {
  try {
    let q = query(collection(db, 'rides'), orderBy('createdAt', 'desc'), limit(pageSize));
    if (statusFilter !== 'all') {
      q = query(collection(db, 'rides'),
        where('status', '==', statusFilter),
        orderBy('createdAt', 'desc'),
        limit(pageSize));
    }
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (e) {
    return [];
  }
}

// ===== Update User Role =====
export async function updateUserRole(userId, newRole) {
  try {
    await updateDoc(doc(db, 'users', userId), { role: newRole });
    showToast('تم تحديث دور المستخدم', 'success');
    return { success: true };
  } catch (e) {
    showToast('حدث خطأ أثناء التحديث', 'error');
    return { success: false };
  }
}

// ===== Delete User (soft) =====
export async function banUser(userId) {
  try {
    await updateDoc(doc(db, 'users', userId), {
      banned: true,
      bannedAt: serverTimestamp()
    });
    showToast('تم حظر المستخدم', 'warning');
    return { success: true };
  } catch (e) {
    showToast('حدث خطأ', 'error');
    return { success: false };
  }
}

// ===== Delete Ride =====
export async function adminDeleteRide(rideId) {
  try {
    await deleteDoc(doc(db, 'rides', rideId));
    showToast('تم حذف الرحلة', 'success');
    return { success: true };
  } catch (e) {
    showToast('حدث خطأ', 'error');
    return { success: false };
  }
}

// ===== Update Hero Section =====
export async function updateHeroContent(data) {
  try {
    await updateDoc(doc(db, 'settings', 'hero'), {
      title: data.title,
      subtitle: data.subtitle,
      updatedAt: serverTimestamp()
    });
    showToast('تم تحديث الصفحة الرئيسية', 'success');
    return { success: true };
  } catch (e) {
    showToast('حدث خطأ', 'error');
    return { success: false };
  }
}

// ===== Send Broadcast Notification =====
export async function sendBroadcastNotification(title, body) {
  try {
    const usersSnap = await getDocs(collection(db, 'users'));
    const batch = [];
    usersSnap.docs.forEach(d => {
      batch.push({ userId: d.id, title, body, type: 'broadcast' });
    });

    const { createNotification } = await import('./notifications.js');
    await Promise.all(batch.map(n => createNotification(n)));

    showToast(`تم إرسال الإشعار لـ ${batch.length} مستخدم`, 'success');
    return { success: true };
  } catch (e) {
    showToast('حدث خطأ', 'error');
    return { success: false };
  }
}

// ===== Monthly Stats for Chart =====
export async function getMonthlyStats() {
  try {
    const rides = await getAllRides('all', 100);
    const months = {};
    rides.forEach(ride => {
      if (!ride.createdAt) return;
      const date = ride.createdAt.toDate ? ride.createdAt.toDate() : new Date(ride.createdAt);
      const key = `${date.getFullYear()}-${date.getMonth() + 1}`;
      months[key] = (months[key] || 0) + 1;
    });
    return months;
  } catch (e) {
    return {};
  }
}
