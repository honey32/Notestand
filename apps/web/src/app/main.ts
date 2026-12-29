import 'babel-polyfill';
import './_back';
import './App';
// window.checkAuth, window.checkGis を、html の onLoad 等から直に呼び出したいので必要な初期化をする

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register(
    `${import.meta.env.BASE_URL}service-worker.js`
  );
}
