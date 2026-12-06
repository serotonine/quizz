import { createApp } from 'vue';
import '@/assets/css/style.css';
import { createPinia } from 'pinia';
import router from '@/router.ts';
import App from '@/App.vue';
/* import { firebaseApp, firebaseAnalytics } from './plugins/firebase.js';
 */
const pinia = createPinia()
const app = createApp(App);
app
.use(pinia)
.use(router)
.mount('#app');
