import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: () => import('@/views/LoginView.vue')
    },
    {
      path: '/admin',
      name: 'admin',
      component: () => import('@/views/AdminView.vue'),
      meta: { requiresAuth: true, role: 'admin' }
    },
    {
      path: '/estudiante',
      name: 'estudiante',
      component: () => import('@/views/EstudianteView.vue'),
      meta: { requiresAuth: true, role: 'estudiante' }
    },
    {
      path: '/psicologo',
      name: 'psicologo',
      component: () => import('@/views/PsicologoView.vue'),
      meta: { requiresAuth: true, role: 'psicologo' }
    }
  ]
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  if (!authStore.isAuthenticated) {
    authStore.checkAuth()
  }

  if (to.meta.requiresAuth) {
    if (!authStore.isAuthenticated) {
      next({ name: 'login' })
    } else if (to.meta.role && authStore.userRole !== to.meta.role) {
      next({ name: authStore.userRole })
    } else {
      next()
    }
  } else {
    if (to.name === 'login' && authStore.isAuthenticated) {
      next({ name: authStore.userRole })
    } else {
      next()
    }
  }
})
export default router