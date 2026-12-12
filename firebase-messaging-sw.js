// Put this file in the ROOT of your website (same folder as index.html)
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyAC8ZgnSvJEAsEgrGPOSA-Ih9UqNFIOPog",
  authDomain: "kailnest-app.firebaseapp.com",
  projectId: "kailnest-app",
  storageBucket: "kailnest-app.firebasestorage.app",
  messagingSenderId: "845274786181",
  appId: "1:845274786181:web:e47a6e96ea6e17ba35fcec"
});

// Notifications sent with a "notification" payload are shown automatically
// by the browser when the app is closed. No extra code needed.
firebase.messaging();
