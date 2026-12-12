import { createApp } from 'vue';
import { library } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import {
  faArrowRight,
  faArrowUpRightFromSquare,
  faBars,
  faBookOpen,
  faEnvelope,
  faLayerGroup,
  faLocationDot,
  faMagnifyingGlass,
  faPhone,
  faSliders,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';
import App from './App.vue';
import router from './router';
import './main.css';

library.add(faArrowRight, faArrowUpRightFromSquare, faBars, faBookOpen, faEnvelope, faLayerGroup, faLocationDot, faMagnifyingGlass, faPhone, faSliders, faXmark);

createApp(App).component('font-awesome-icon', FontAwesomeIcon).use(router).mount('#app');
