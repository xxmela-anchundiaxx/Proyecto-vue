<template>
  <div class="login-container">
    <div class="login-box">
      <h2>Inicio de Sesión</h2>
      <p class="subtitle">Sistema de Bienestar Universitario ULEAM</p>

      <form @submit.prevent="handleLogin">
        <input
          v-model="formData.correo"
          type="email"
          placeholder="Correo institucional"
          required
        />

        <input
          v-model="formData.password"
          type="password"
          placeholder="Contraseña"
          required
        />

        <select v-model="formData.rol" required>
          <option value="">Seleccione rol</option>
          <option value="admin">Administrador</option>
          <option value="estudiante">Estudiante</option>
          <option value="psicologo">Psicólogo</option>
        </select>

        <button type="submit">Ingresar</button>
      </form>

      <p v-if="mensaje" :class="mensajeClase">{{ mensaje }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import  API  from '@/services/api'

const router = useRouter()
const authStore = useAuthStore()

const formData = ref({
  correo: '',
  password: '',
  rol: ''
})

const mensaje = ref('')
const mensajeClase = ref('')

function handleLogin() {
  const { correo, password, rol } = formData.value

  // Validar campos vacíos
  if (!correo || !password || !rol) {
    mostrarError('⚠️ Por favor complete todos los campos')
    return
  }

  // Validar correo institucional
  if (!correo.includes('@uleam.com') && !correo.includes('@uleam.edu.ec')) {
    mostrarError('⚠️ Debe usar un correo institucional ULEAM')
    return
  }

  // Validar usuario con el servicio API
  const usuario = API.validarUsuario(correo, password)

  if (!usuario) {
    mostrarError('❌ Correo o contraseña incorrectos')
    return
  }

  // Validar rol
  if (usuario.rol !== rol) {
    mostrarError('❌ El rol seleccionado no coincide con su cuenta')
    return
  }

  // Login exitoso
  mostrarExito('✅ Ingreso exitoso. Redirigiendo...')

  authStore.login(usuario)

  setTimeout(() => {
    router.push({ name: usuario.rol })
  }, 1000)
}

function mostrarError(msg) {
  mensaje.value = msg
  mensajeClase.value = 'error'
}

function mostrarExito(msg) {
  mensaje.value = msg
  mensajeClase.value = 'exito'
}
</script>

<style scoped>
.login-container {
  font-family: Arial, Helvetica, sans-serif;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-image: url('/uleam.webp');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.login-box {
  background: white;
  padding: 50px;
  width: 450px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  text-align: center;
}

.login-box h2 {
  margin-bottom: 10px;
  color: #c62828;
  font-size: 28px;
}

.subtitle {
  color: #666;
  font-size: 13px;
  margin-bottom: 20px;
}

.login-box input,
.login-box select {
  width: 100%;
  padding: 14px;
  margin-top: 16px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 16px;
  box-sizing: border-box;
}

.login-box button {
  margin-top: 24px;
  width: 100%;
  padding: 16px;
  background: #c62828;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 18px;
  font-weight: bold;
  transition: background 0.3s;
}

.login-box button:hover {
  background: #8b1c1c;
}

p.error {
  margin-top: 15px;
  font-size: 14px;
  font-weight: bold;
  color: #c62828;
}

p.exito {
  margin-top: 15px;
  font-size: 14px;
  font-weight: bold;
  color: #2e7d32;
}
</style>
