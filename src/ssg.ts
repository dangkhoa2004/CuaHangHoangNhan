import { createSSRApp } from 'vue';
import { renderToString } from '@vue/server-renderer';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import App from './App.vue';
import router from './router';
import { pages } from './seo';
import './icons';
export { pages };

export async function renderPage(path: string) {
  await router.push(path);
  await router.isReady();
  const app = createSSRApp(App).component('font-awesome-icon', FontAwesomeIcon).use(router);
  const html = await renderToString(app);
  return { html, meta: router.currentRoute.value.meta };
}
