/**
 * Firebase Configuration
 * Replace placeholder values with your Firebase Console project credentials.
 */

export const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'your-project-id.firebaseapp.com',
  projectId: 'your-project-id',
  storageBucket: 'your-project-id.firebasestorage.app',
  messagingSenderId: 'YOUR_SENDER_ID',
  appId: 'YOUR_APP_ID',
};

// Backend API URL
// Android Emulator: 10.0.2.2 (for a physical device, replace with your LAN IP)
export const API_BASE_URL = __DEV__
  ? 'http://10.0.2.2:3000/api'
  : 'https://your-production-url.com/api';

export default firebaseConfig;
