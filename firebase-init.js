var firebaseConfig = {
  apiKey: "AIzaSyBsXp1vlnYPn-H4V_Csb__uQWF2ya_enXQ",
  authDomain: "hadiengio-quanlyduan.firebaseapp.com",
  projectId: "hadiengio-quanlyduan",
  storageBucket: "hadiengio-quanlyduan.firebasestorage.app",
  messagingSenderId: "953308023944",
  appId: "1:953308023944:web:231a46a860fe493e03633d"
};

// Guard against this file's top-level state ever being re-run/re-declared in the
// same page (idempotent no matter how many times the script tag executes) —
// re-creating this object on a second run would wipe out an already-working
// connection and force everything back to "not ready".
window.__fb = window.__fb || {
  db: null, auth: null, storage: null,
  ready: false, error: null
};

// The 4 Firebase compat SDK scripts are injected dynamically (see helmet) and
// fetched live from gstatic, so they can settle a beat after this file runs.
// Poll for the SDK to be fully present instead of assuming it's ready the
// instant this script runs — avoids an uncaught "firebase.auth is not a function".
function __fbBoot(attemptsLeft) {
  var sdkReady = typeof firebase !== 'undefined' &&
    typeof firebase.initializeApp === 'function' &&
    typeof firebase.auth === 'function' &&
    typeof firebase.firestore === 'function' &&
    typeof firebase.storage === 'function';

  if (!sdkReady) {
    if (attemptsLeft <= 0) {
      window.__fb.error = 'Không tải được thư viện Firebase (SDK auth/firestore/storage chưa sẵn sàng).';
      window.dispatchEvent(new Event('fb-error'));
      console.error('Firebase init error: SDK not ready after retries');
      return;
    }
    setTimeout(function () { __fbBoot(attemptsLeft - 1); }, 100);
    return;
  }

  try {
    if (!firebase.apps || !firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }
    var __fbdb = firebase.firestore();
    var __fbauth = firebase.auth();
    var __fbstorage = firebase.storage();

    window.__fb.db = __fbdb;
    window.__fb.auth = __fbauth;
    window.__fb.storage = __fbstorage;

    __fbauth.signInAnonymously().then(function () {
      window.__fb.ready = true;
      window.dispatchEvent(new Event('fb-ready'));
    }).catch(function (err) {
      window.__fb.error = err.message;
      window.dispatchEvent(new Event('fb-error'));
      console.error('Firebase init error:', err);
    });
  } catch (err) {
    window.__fb.error = err.message;
    window.dispatchEvent(new Event('fb-error'));
    console.error('Firebase init error:', err);
  }
}

// Idempotency guard: if this script ever executes more than once in the same
// page, only the first run starts the poll/init/sign-in chain. A second run
// re-calling signInAnonymously() while the first is already ready could
// spuriously dispatch fb-error and break an already-working connection.
if (window.__fb.ready) {
  window.dispatchEvent(new Event('fb-ready'));
} else if (!window.__fbBootStarted) {
  window.__fbBootStarted = true;
  __fbBoot(120); // ~12s max wait for the 4 SDK scripts to finish loading/executing (under the app's 15s outer timeout)
}
