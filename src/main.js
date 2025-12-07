import { createApp } from 'vue'
import App from './App.vue'

import { createRouter, createMemoryHistory } from 'vue-router';
import HOME from './page/home.vue';
import RESTAURANT from './page/Restaurant.vue';

const routes = [
    {path: '/', component: HOME},
    {name:'Restaurant', path: '/Restaurant/:name', component: RESTAURANT}

]

const router = createRouter({
    history: createMemoryHistory(),
    routes
});

const VueApp = createApp(App)
VueApp.use(router)

VueApp.mount('#app');
