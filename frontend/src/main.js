import { createApp } from 'vue';
import App from './App.vue';
import router from './router';

import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import './style.css';

createApp(App).use(router).mount('#app');
