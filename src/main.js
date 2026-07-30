import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import routes from './router'
import { createPinia } from 'pinia'

import Toast from 'vue-toastification'
import 'vue-toastification/dist/index.css'


createApp(App)
    .use(routes)
    .use(createPinia())
    .use(Toast)
    .mount('#app')


