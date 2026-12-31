// Firebase 網頁應用程式設定
// 注意：Web 端的 firebaseConfig 可安全放於公開 Repo，真正的資料存取權限由 Firestore Security Rules 與 Google 登入白名單控制。

export const TRIP_ID = 'okinawa-2027';

export const firebaseConfig = {
  apiKey: 'AIzaSyBtKf7Hwt_59kKJRe1FetNnkqdiHGYU76w',
  authDomain: 'okinawa-2027-family.firebaseapp.com',
  projectId: 'okinawa-2027-family',
  storageBucket: 'okinawa-2027-family.firebasestorage.app',
  messagingSenderId: '213849572782',
  appId: '1:213849572782:web:6f50f9677e6384ccecf43f'
};

export function isFirebaseConfigured() {
  return (
    firebaseConfig.apiKey &&
    !firebaseConfig.apiKey.startsWith('YOUR_') &&
    firebaseConfig.projectId &&
    !firebaseConfig.projectId.startsWith('YOUR_')
  );
}
