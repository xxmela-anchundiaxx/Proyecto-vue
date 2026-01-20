import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const isAuthenticated = ref(false)

  const userRole = computed(() => user.value?.rol || null)
  const userName = computed(() => user.value ? `${user.value.nombre} ${user.value.apellido}` : '')

  function login(userData) {
    user.value = userData
    isAuthenticated.value = true
    sessionStorage.setItem('login', 'true')
    sessionStorage.setItem('rol', userData.rol)
    sessionStorage.setItem('usuario', JSON.stringify(userData))
  }

  function logout() {
    user.value = null
    isAuthenticated.value = false
    sessionStorage.clear()
  }

  function checkAuth() {
    const savedUser = sessionStorage.getItem('usuario')
    const savedLogin = sessionStorage.getItem('login')
    
    if (savedLogin === 'true' && savedUser) {
      user.value = JSON.parse(savedUser)
      isAuthenticated.value = true
      return true
    }
    return false
  }

  return {
    user,
    isAuthenticated,
    userRole,
    userName,
    login,
    logout,
    checkAuth
  }
})