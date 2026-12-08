importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyCuNJlatOr6DlnZzLKIHKJDMxKrU3btHS0",
  authDomain: "halbat-al-abtal.firebaseapp.com",
  projectId: "halbat-al-abtal",
  storageBucket: "halbat-al-abtal.firebasestorage.app",
  messagingSenderId: "573454238326",
  appId: "1:573454238326:web:5968a9174977becd605557"
});

var messaging = firebase.messaging();

messaging.onBackgroundMessage(function(payload) {
  self.registration.showNotification(payload.notification.title, {
    body: payload.notification.body,
    icon: '/icon.png'
  });
});
