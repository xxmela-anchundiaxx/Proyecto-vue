<template>
  <div class="estudiante-layout">
    <Sidebar
      gradient="linear-gradient(180deg, #6a1b9a, #8e24aa)"
      icon-color="#6a1b9a"
      icon-text="EST"
      menu-title="MENÚ"
      :menu-items="menuItems"
      :seccion-activa="seccionActiva"
      @cambiar-seccion="cambiarSeccion"
      @cerrar-sesion="cerrarSesion"
    />

    <div class="main-content">
      <HeaderBar
        titulo="PANEL DE ESTUDIANTE"
        :user-name="authStore.userName"
        background-color="linear-gradient(90deg, #7b1fa2, #9c27b0)"
        text-color="white"
      />

      <div class="content">
        <!-- Dashboard -->
        <div v-show="seccionActiva === 'dashboard'" class="section">
          <div class="dashboard-welcome">
            <h1>Bienvenido! a</h1>
            <p class="subtitle">Bienestar Universitario ULEAM</p>
          </div>

          <img src="/Estudiante.jpg" alt="Bienestar Estudiantil" class="dashboard-image" />

          <div class="dashboard-cards">
            <div class="dashboard-card" @click="cambiarSeccion('reservar')">
              <div class="dashboard-card-icon">
                <svg fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd"/>
                </svg>
              </div>
              <h3>RESERVAR CITA</h3>
              <p>Agenda tu cita médica</p>
            </div>

            <div class="dashboard-card" @click="cambiarSeccion('mis-citas')">
              <div class="dashboard-card-icon">
                <svg fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
                  <path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                </svg>
              </div>
              <h3>MIS CITAS</h3>
              <p>Consulta tus citas programadas</p>
            </div>
          </div>
        </div>

        <!-- Reservar Cita -->
        <div v-show="seccionActiva === 'reservar'" class="section">
          <div class="card-form">
            <div class="form-header">
              <h2>Registrar Nueva Cita</h2>
              <button class="btn-cancelar" @click="limpiarFormulario">
                Cancelar y volver
              </button>
            </div>

            <form @submit.prevent="guardarCita">
              <div class="form-group">
                <label>Descripción</label>
                <input
                  type="text"
                  v-model="formCita.descripcion"
                  placeholder="Describe brevemente la consulta"
                  required
                />
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label>Especialidad</label>
                  <select v-model="formCita.especialidad" required @change="cargarMedicos">
                    <option value="">Seleccionar especialidad</option>
                    <option
                      v-for="esp in especialidades"
                      :key="esp.id"
                      :value="esp.nombre"
                    >
                      {{ esp.nombre }}
                    </option>
                  </select>
                </div>

                <div class="form-group">
                  <label>Médico</label>
                  <select v-model="formCita.medico" required :disabled="!formCita.especialidad">
                    <option value="">{{ formCita.especialidad ? 'Seleccione un médico' : 'Seleccione primero una especialidad' }}</option>
                    <option
                      v-for="med in medicosFiltrados"
                      :key="med.id"
                      :value="`${med.nombre} ${med.apellido}`"
                    >
                      {{ med.nombre }} {{ med.apellido }}
                    </option>
                  </select>
                </div>
              </div>

              <div class="form-group">
                <label>Fecha</label>
                <input type="date" v-model="formCita.fecha" required @change="cargarHorarios" />
              </div>

              <div class="form-group">
                <label>Hora de atención</label>
                <div v-if="!formCita.medico || !formCita.fecha" class="info-box">
                  Seleccione un médico y una fecha, para ver sus horas disponibles.
                </div>
                <div v-else class="horarios-grid">
                  <label
                    v-for="(horario, index) in horarios"
                    :key="index"
                    class="radio-option"
                  >
                    <input
                      type="radio"
                      name="horario"
                      :value="horario"
                      v-model="formCita.horario"
                    />
                    <span>{{ horario }}</span>
                  </label>
                </div>
              </div>

              <div class="form-group">
                <label>Tipo de consulta</label>
                <div class="radio-group">
                  <label class="radio-option">
                    <input type="radio" name="tipo" value="Consulta" v-model="formCita.tipo" required />
                    <span>Consulta</span>
                  </label>
                  <label class="radio-option">
                    <input type="radio" name="tipo" value="Examen" v-model="formCita.tipo" />
                    <span>Examen</span>
                  </label>
                  <label class="radio-option">
                    <input type="radio" name="tipo" value="Operación" v-model="formCita.tipo" />
                    <span>Operación</span>
                  </label>
                </div>
              </div>

              <button type="submit" class="btn-guardar">Guardar</button>
            </form>
          </div>
        </div>

        <!-- Mis Citas -->
        <div v-show="seccionActiva === 'mis-citas'" class="section">
          <div class="card-container">
            <h2>Mis citas</h2>

            <div class="tabs">
              <button
                class="tab"
                :class="{ active: tabActual === 'proximas' }"
                @click="cambiarTab('proximas')"
              >
                Mis próximas citas
              </button>
              <button
                class="tab"
                :class="{ active: tabActual === 'confirmar' }"
                @click="cambiarTab('confirmar')"
              >
                Citas por confirmar
              </button>
              <button
                class="tab"
                :class="{ active: tabActual === 'historial' }"
                @click="cambiarTab('historial')"
              >
                Historial de citas
              </button>
            </div>

            <!-- Próximas Citas -->
            <div v-show="tabActual === 'proximas'" class="tab-content">
              <DataTable
                :columns="columnasCitas"
                :data="citasProximas"
                :show-edit="false"
                :show-delete="false"
                no-data-message="No hay citas próximas"
              >
                <template #actions="{ index }">
                  <button class="btn-cancelar-cita" @click="cancelarCita('proximas', index)">
                    Cancelar
                  </button>
                </template>
              </DataTable>
            </div>

            <!-- Citas por Confirmar -->
            <div v-show="tabActual === 'confirmar'" class="tab-content">
              <DataTable
                :columns="columnasCitas"
                :data="citasConfirmar"
                :show-edit="false"
                :show-delete="false"
                no-data-message="No hay citas por confirmar"
              >
                <template #actions="{ index }">
                  <button class="btn-confirmar" @click="confirmarCita(index)">Confirmar</button>
                  <button class="btn-cancelar-cita" @click="cancelarCita('confirmar', index)">
                    Cancelar
                  </button>
                </template>
              </DataTable>
            </div>

            <!-- Historial -->
            <div v-show="tabActual === 'historial'" class="tab-content">
              <DataTable
                :columns="columnasHistorial"
                :data="citasHistorial"
                :show-actions="false"
                no-data-message="No hay historial de citas"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { API } from '@/services/api'
import Sidebar from '@/components/Sidebar.vue'
import HeaderBar from '@/components/HeaderBar.vue'
import DataTable from '@/components/DataTable.vue'

const router = useRouter()
const authStore = useAuthStore()

const seccionActiva = ref('dashboard')
const tabActual = ref('proximas')

const especialidades = ref([])
const medicos = ref([])

const formCita = ref({
  descripcion: '',
  especialidad: '',
  medico: '',
  fecha: '',
  horario: '',
  tipo: 'Consulta'
})

const horarios = [
  '7:00 AM - 7:30 AM',
  '7:30 AM - 8:00 AM',
  '3:00 PM - 3:30 PM',
  '3:30 PM - 4:00 PM',
  '4:30 PM - 5:00 PM',
  '5:00 PM - 5:30 PM',
  '5:30 PM - 6:00 PM'
]

const citasProximas = ref([
  {
    descripcion: 'Consulta general',
    especialidad: 'Psicología Clínica',
    medico: 'Dra. Karen Pérez',
    fecha: '2026-01-25',
    hora: '8:00 AM',
    tipo: 'Consulta'
  }
])

const citasConfirmar = ref([])
const citasHistorial = ref([])

const menuItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: '<path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>'
  },
  {
    id: 'reservar',
    label: 'Reservar Cita',
    icon: '<path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd"/>'
  },
  {
    id: 'mis-citas',
    label: 'Mis Citas',
    icon: '<path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/><path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>'
  }
]

const columnasCitas = [
  { key: 'descripcion', label: 'DESCRIPCIÓN' },
  { key: 'especialidad', label: 'ESPECIALIDAD' },
  { key: 'medico', label: 'MÉDICO' },
  { key: 'fecha', label: 'FECHA' },
  { key: 'hora', label: 'HORA' },
  { key: 'tipo', label: 'TIPO' }
]

const columnasHistorial = [
  { key: 'especialidad', label: 'ESPECIALIDAD' },
  { key: 'fecha', label: 'FECHA' },
  { key: 'hora', label: 'HORA' },
  { key: 'estado', label: 'ESTADO' }
]

const medicosFiltrados = computed(() => {
  if (!formCita.value.especialidad) return []
  return medicos.value.filter(m => m.especialidad === formCita.value.especialidad)
})

onMounted(() => {
  especialidades.value = API.obtenerEspecialidades()
  medicos.value = API.obtenerMedicos()
})

function cambiarSeccion(seccion) {
  seccionActiva.value = seccion
}

function cambiarTab(tab) {
  tabActual.value = tab
}

function cargarMedicos() {
  formCita.value.medico = ''
}

function cargarHorarios() {
  // Los horarios ya están precargados
}

function guardarCita() {
  if (!formCita.value.horario) {
    alert('Por favor seleccione un horario')
    return
  }

  const nuevaCita = {
    descripcion: formCita.value.descripcion,
    especialidad: formCita.value.especialidad,
    medico: formCita.value.medico,
    fecha: formCita.value.fecha,
    hora: formCita.value.horario.split(' - ')[0],
    tipo: formCita.value.tipo
  }

  citasConfirmar.value.push(nuevaCita)
  alert('Cita registrada exitosamente')
  limpiarFormulario()
  cambiarSeccion('mis-citas')
  cambiarTab('confirmar')
}

function limpiarFormulario() {
  formCita.value = {
    descripcion: '',
    especialidad: '',
    medico: '',
    fecha: '',
    horario: '',
    tipo: 'Consulta'
  }
}

function confirmarCita(index) {
  const cita = citasConfirmar.value[index]
  citasProximas.value.push(cita)
  citasConfirmar.value.splice(index, 1)
  alert('Cita confirmada exitosamente')
}

function cancelarCita(tipo, index) {
  if (!confirm('¿Está seguro de cancelar esta cita?')) return

  let cita
  if (tipo === 'proximas') {
    cita = citasProximas.value[index]
    citasProximas.value.splice(index, 1)
  } else {
    cita = citasConfirmar.value[index]
    citasConfirmar.value.splice(index, 1)
  }

  citasHistorial.value.unshift({
    especialidad: cita.especialidad,
    fecha: cita.fecha,
    hora: cita.hora,
    estado: 'Cancelada'
  })

  alert('Cita cancelada')
}

function cerrarSesion() {
  if (confirm('¿Está seguro de que desea cerrar sesión?')) {
    authStore.logout()
    router.push({ name: 'login' })
  }
}
</script>

<style scoped>
.estudiante-layout {
  display: flex;
  height: 100vh;
  background: #f4f7fb;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.content {
  padding: 25px;
  overflow-y: auto;
  flex: 1;
}

.section {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.dashboard-welcome {
  text-align: center;
  margin-bottom: 40px;
}

.dashboard-welcome h1 {
  font-size: 28px;
  color: #333;
  margin-bottom: 10px;
}

.subtitle {
  font-size: 24px;
  color: #7b1fa2;
  font-weight: 600;
}

.dashboard-image {
  width: 100%;
  max-height: 350px;
  object-fit: cover;
  border-radius: 12px;
  margin-bottom: 40px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

.dashboard-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.dashboard-card {
  background: white;
  border-radius: 12px;
  padding: 30px;
  text-align: center;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s, box-shadow 0.3s;
  cursor: pointer;
}

.dashboard-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
}

.dashboard-card-icon {
  width: 70px;
  height: 70px;
  background: linear-gradient(135deg, #7b1fa2, #9c27b0);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
}

.dashboard-card-icon svg {
  width: 35px;
  height: 35px;
  color: white;
}

.dashboard-card h3 {
  font-size: 18px;
  color: #333;
  margin-bottom: 10px;
}

.dashboard-card p {
  font-size: 14px;
  color: #666;
}

.card-form,
.card-container {
  background: white;
  border-radius: 12px;
  padding: 25px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
}

.form-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.form-header h2 {
  color: #333;
  font-size: 20px;
}

.form-group {
  margin-bottom: 18px;
}

.form-group label {
  display: block;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #333;
}

.form-group input,
.form-group select {
  width: 100%;
  padding: 10px 12px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 14px;
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group select:focus {
  outline: none;
  border-color: #8e24aa;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

.info-box {
  background: #f3e5f5;
  padding: 15px;
  border-radius: 6px;
  color: #6a1b9a;
  font-size: 14px;
}

.horarios-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 10px;
}

.radio-option {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
}

.radio-option:hover {
  background: #f5f5f5;
}

.radio-option input[type='radio'] {
  width: auto;
}

.radio-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.btn-guardar {
  background: #7b1fa2;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  margin-top: 10px;
  transition: background 0.3s;
}

.btn-guardar:hover {
  background: #6a1b9a;
}

.btn-cancelar {
  background: #424242;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.btn-cancelar:hover {
  background: #616161;
}

.btn-cancelar-cita {
  background: #e53935;
  color: white;
  border: none;
  padding: 6px 14px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
}

.btn-cancelar-cita:hover {
  background: #c62828;
}

.btn-confirmar {
  background: #43a047;
  color: white;
  border: none;
  padding: 6px 14px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
  margin-right: 5px;
}

.tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  border-bottom: 2px solid #eee;
}

.tab {
  background: transparent;
  border: none;
  padding: 12px 20px;
  cursor: pointer;
  font-size: 14px;
  color: #666;
  border-bottom: 3px solid transparent;
  transition: all 0.3s;
}

.tab:hover {
  color: #8e24aa;
}

.tab.active {
  color: #7b1fa2;
  border-bottom-color: #7b1fa2;
  font-weight: 600;
}

@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
  }

  .dashboard-cards {
    grid-template-columns: 1fr;
  }
}
</style>