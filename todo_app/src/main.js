import { createApp } from 'vue'
import { devtools } from '@vue/devtools'
if (process.env.NODE_ENV === 'development') {
  devtools.connect()
}
import App from "./App.vue";
import router from "./router";

const app = createApp(App);
app.use(router);
app.mount("#app");