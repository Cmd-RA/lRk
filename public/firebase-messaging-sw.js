
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyCfV9ujcF4U13zijMytcn36JTxv1PJ0XZ8",
  authDomain: "raja2026.firebaseapp.com",
  projectId: "raja2026",
  storageBucket: "raja2026.firebasestorage.app",
  messagingSenderId: "703658711123",
  appId: "1:703658711123:web:8e9b57ef4e6253366d4ea6"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Received background message ', payload);
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/favicon.ico'
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
