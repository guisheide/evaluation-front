import { createRouter, createWebHistory } from 'vue-router'

import UserList from '../views/UserList.vue'
import UserForm from '../views/UserForm.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: UserList
  },
  {
    path: '/users/new',
    name: 'user-new',
    component: UserForm
  },
  {
    path: '/users/edit/:id',
    name: 'user-edit',
    component: UserForm
  },
]

const router = createRouter({
  history: createWebHistory(), 
  routes
})

export default router