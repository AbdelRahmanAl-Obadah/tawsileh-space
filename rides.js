// ===================================================
// rides.js - Rides Service Module
// ===================================================

import { db } from './Firebaseconfig.js';
import {
  collection, doc, addDoc, getDoc, getDocs,
  updateDoc, deleteDoc, query, where, orderBy,
  limit, startAfter, onSnapshot, arrayUnion,
  serverTimestamp, increment
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { showToast } from './toast.js';
import { createNotification } from './notifications.js';

const RIDES_COL = 'rides';

// ===== Create Ride =====
export async function createRide(data, user) {
  try {
    const rideData = {
      createdBy: user.uid,
      creatorName: user.displayName || data.creatorName,
      creatorPhone: data.creatorPhone,
      from: data.from,
      to: data.to,
      date: data.date,
      time: data.time,
      genderType: data.genderType,
      smoking: data.smoking || false,
      pricePerSeat: Number(data.pricePerSeat),
      maxSeats: Number(data.maxSeats),
      currentSeats: 1,
      passengers: [user.uid],
      driverId: '',
      driverName: '',
      driverPhone: '',
      carName: '',
      status: 'open',
      notes: data.notes || '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };

    const ref = await addDoc(collection(db, RIDES_COL), rideData);
    showToast('تم إنشاء رحلتك بنجاح', 'success');
    return { success: true, id: ref.id };
  } catch (e) {
    console.error('createRide error:', e);
    showToast('حدث خطأ أثناء إنشاء الرحلة', 'error');
    return { success: false };
  }
}

// ===== Get Rides with Filters =====
export async function getRides(filters = {}, lastDoc = null, pageSize = 10) {
  try {
    const parts = [collection(db, RIDES_COL), where('status', '==', 'open')];

    if (filters.genderType && filters.genderType !== 'all') {
      parts.push(where('genderType', '==', filters.genderType));
    }
    if (filters.smoking !== undefined && filters.smoking !== 'all') {
      parts.push(where('smoking', '==', filters.smoking === 'true'));
    }
    if (filters.from) {
      parts.push(where('from', '==', filters.from));
    }

    parts.push(orderBy('createdAt', 'desc'));
    if (lastDoc) parts.push(startAfter(lastDoc));
    parts.push(limit(pageSize));

    const q = query(...parts);

    const snap = await getDocs(q);
    const rides = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    const lastVisible = snap.docs[snap.docs.length - 1] || null;

    return { rides, lastVisible };
  } catch (e) {
    console.error('getRides error:', e);
    return { rides: [], lastVisible: null };
  }
}

// ===== Get Single Ride =====
export async function getRide(rideId) {
  try {
    const snap = await getDoc(doc(db, RIDES_COL, rideId));
    if (snap.exists()) return { id: snap.id, ...snap.data() };
    return null;
  } catch (e) {
    console.error('getRide error:', e);
    return null;
  }
}

// ===== Join Ride =====
export async function joinRide(rideId, userId) {
  try {
    const ride = await getRide(rideId);
    if (!ride) return { success: false, error: 'not_found' };
    if (ride.status !== 'open') return { success: false, error: 'not_open' };
    if (ride.passengers.includes(userId)) return { success: false, error: 'already_joined' };
    if (ride.currentSeats >= ride.maxSeats) return { success: false, error: 'full' };

    await updateDoc(doc(db, RIDES_COL, rideId), {
      passengers: arrayUnion(userId),
      currentSeats: increment(1),
      updatedAt: serverTimestamp()
    });

    // Notify ride creator
    await createNotification({
      userId: ride.createdBy,
      title: 'راكب جديد',
      body: 'انضم راكب جديد لرحلتك',
      rideId,
      type: 'passenger_joined'
    });

    showToast('تم الانضمام للرحلة بنجاح', 'success');
    return { success: true };
  } catch (e) {
    console.error('joinRide error:', e);
    showToast('حدث خطأ أثناء الانضمام', 'error');
    return { success: false };
  }
}

// ===== Leave Ride =====
export async function leaveRide(rideId, userId) {
  try {
    const ride = await getRide(rideId);
    if (!ride) return { success: false };

    const updatedPassengers = ride.passengers.filter(p => p !== userId);
    await updateDoc(doc(db, RIDES_COL, rideId), {
      passengers: updatedPassengers,
      currentSeats: increment(-1),
      updatedAt: serverTimestamp()
    });

    showToast('تم مغادرة الرحلة', 'info');
    return { success: true };
  } catch (e) {
    console.error('leaveRide error:', e);
    return { success: false };
  }
}

// ===== Driver: Accept Ride =====
export async function acceptRide(rideId, driver) {
  try {
    await updateDoc(doc(db, RIDES_COL, rideId), {
      status: 'accepted',
      driverId: driver.uid,
      driverName: driver.name,
      driverPhone: driver.phone,
      carName: driver.carName || '',
      updatedAt: serverTimestamp()
    });

    const ride = await getRide(rideId);
    // Notify all passengers
    for (const passengerId of ride.passengers) {
      await createNotification({
        userId: passengerId,
        title: 'تم قبول رحلتك',
        body: `السائق ${driver.name} قبل رحلتك`,
        rideId,
        type: 'ride_accepted'
      });
    }

    showToast('تم قبول الرحلة بنجاح!', 'success');
    return { success: true };
  } catch (e) {
    console.error('acceptRide error:', e);
    showToast('حدث خطأ أثناء قبول الرحلة', 'error');
    return { success: false };
  }
}

// ===== Driver: Start Ride =====
export async function startRide(rideId) {
  try {
    const ride = await getRide(rideId);
    await updateDoc(doc(db, RIDES_COL, rideId), {
      status: 'in_progress',
      startedAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });

    for (const passengerId of ride.passengers) {
      await createNotification({
        userId: passengerId,
        title: 'الرحلة بدأت',
        body: 'السائق في الطريق إليك',
        rideId,
        type: 'ride_started'
      });
    }

    showToast('بدأت الرحلة', 'success');
    return { success: true };
  } catch (e) {
    console.error('startRide error:', e);
    return { success: false };
  }
}

// ===== Complete Ride =====
export async function completeRide(rideId) {
  try {
    const ride = await getRide(rideId);
    await updateDoc(doc(db, RIDES_COL, rideId), {
      status: 'completed',
      completedAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });

    for (const passengerId of ride.passengers) {
      await createNotification({
        userId: passengerId,
        title: 'وصلتم بسلامة',
        body: 'تم إنهاء الرحلة بنجاح',
        rideId,
        type: 'ride_completed'
      });
    }

    showToast('تم إنهاء الرحلة بنجاح!', 'success');
    return { success: true };
  } catch (e) {
    return { success: false };
  }
}

// ===== Cancel Ride =====
export async function cancelRide(rideId, userId) {
  try {
    const ride = await getRide(rideId);
    if (!ride) return { success: false };
    if (ride.createdBy !== userId && ride.driverId !== userId) {
      showToast('غير مصرح لك بإلغاء هذه الرحلة', 'error');
      return { success: false };
    }

    await updateDoc(doc(db, RIDES_COL, rideId), {
      status: 'cancelled',
      updatedAt: serverTimestamp()
    });

    for (const passengerId of ride.passengers) {
      if (passengerId !== userId) {
        await createNotification({
          userId: passengerId,
          title: 'تم إلغاء الرحلة',
          body: 'تم إلغاء الرحلة التي انضممت إليها',
          rideId,
          type: 'ride_cancelled'
        });
      }
    }

    showToast('تم إلغاء الرحلة', 'warning');
    return { success: true };
  } catch (e) {
    return { success: false };
  }
}

// ===== Real-time Ride Listener =====
export function listenToRide(rideId, callback) {
  return onSnapshot(doc(db, RIDES_COL, rideId), (snap) => {
    if (snap.exists()) callback({ id: snap.id, ...snap.data() });
  });
}

// ===== Listen to Open Rides =====
export function listenToOpenRides(callback) {
  const q = query(
    collection(db, RIDES_COL),
    where('status', '==', 'open'),
    orderBy('createdAt', 'desc'),
    limit(20)
  );
  return onSnapshot(q, (snap) => {
    const rides = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    callback(rides);
  });
}

// ===== Get User Rides =====
export async function getUserRides(userId) {
  try {
    const q = query(
      collection(db, RIDES_COL),
      where('passengers', 'array-contains', userId),
      orderBy('createdAt', 'desc')
    );
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (e) {
    console.error('getUserRides error:', e);
    return [];
  }
}

// ===== Get Driver Rides =====
export async function getDriverRides(driverId) {
  try {
    const q = query(
      collection(db, RIDES_COL),
      where('driverId', '==', driverId),
      orderBy('createdAt', 'desc')
    );
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (e) {
    return [];
  }
}

// ===== Status Label Helper =====
export function getStatusLabel(status) {
  const labels = {
    open: { text: 'مفتوحة', class: 'status-open' },
    accepted: { text: 'مقبولة', class: 'status-accepted' },
    in_progress: { text: 'جارية', class: 'status-progress' },
    completed: { text: 'منتهية', class: 'status-completed' },
    cancelled: { text: 'ملغية', class: 'status-cancelled' }
  };
  return labels[status] || { text: status, class: '' };
}
