import { createApp } from 'vue';
import '@/assets/css/style.css';
import router from '@/router.ts';
import App from '@/App.vue';
/* import { firebaseApp, firebaseAnalytics } from './plugins/firebase.js';
 */

const app = createApp(App);
app.use(router);
app.mount('#app');
