import { createApp, createSSRApp } from 'vue';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import App from './App.vue';
import router from './router';
import './icons';
import './main.css';

const mount = document.querySelector('#app')!;
const app = mount.hasChildNodes() ? createSSRApp(App) : createApp(App);
app.component('font-awesome-icon', FontAwesomeIcon).use(router).mount(mount);
