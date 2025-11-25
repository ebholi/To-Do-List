import { createApp } from 'vue'
import { devtools } from '@vue/devtools'
if (process.env.NODE_ENV === 'development') {
  devtools.connect()
}
import App from './App.vue'

createApp(App).mount('#app')
