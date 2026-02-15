import { route } from 'quasar/wrappers';
import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/PaymentPage.vue') },
      { path: 'balance', component: () => import('pages/BalancePage.vue') },
    ],
  },
];

export default route(function () {
  return createRouter({
    history: createWebHistory(),
    routes,
  });
});
