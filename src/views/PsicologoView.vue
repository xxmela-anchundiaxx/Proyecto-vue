<template>
  <div class="psicologo-layout">
    <Sidebar
      gradient="linear-gradient(180deg, #0d47a1, #1976d2)"
      icon-color="#0d47a1"
      icon-text="PSI"
      menu-title="GESTIONAR DATOS"
      :menu-items="menuItems"
      :seccion-activa="seccionActiva"
      @cambiar-seccion="cambiarSeccion"
      @cerrar-sesion="cerrarSesion"
    />

    <div class="main-content">
      <HeaderBar
        titulo="PANEL DE PSICOLOGÍA"
        :user-name="authStore.userName"
        background-color="white"
        text-color="#0d47a1"
      />

      <div class="content">
        <!-- Dashboard -->
        <div v-show="seccionActiva === 'dashboard'" class="section">
          <div class="dashboard-container">
            <div class="dashboard-header">
              <h2>Bienvenido! a <span>Bienestar Universitario ULEAM</span></h2>
            </div>
            <img src="/psicologo.jpg" alt="Psicología" class="dashboard-image" />
            <div class="dashboard-options">
              <div
                v-for="card in dashboardCards"
                :key="card.id"
                class="option-card"
                @click="cambiarSeccion(card.seccion)"
              >
                <div class="option-icon" v-html="card.icon"></div>
                <h3>{{ card.titulo }}</h3>
              </div>
            </div>
          </div>
        </div>

        <!-- Pacientes -->
        <div v-show="seccionActiva === 'pacientes'" class="section">
          <div class="content-header">
            <h2>Pacientes</h2>
            <button class="btn-nuevo" @click="abrirModal('pacientes')">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd"/>
              </svg>
              Nuevo Paciente
            </button>
          </div>
          <DataTable
            :columns="columnasPacientes"
            :data="pacientes"
            @editar="editarPaciente"
            @eliminar="eliminarPaciente"
          />
        </div>

        <!-- Citas -->
        <div v-show="seccionActiva === 'citas'" class="section">
          <div class="content-header">
            <h2>Citas Médicas</h2>
            <button class="btn-nuevo" @click="abrirModal('citas')">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd"/>
              </svg>
              Nueva Cita
            </button>
          </div>
          <DataTable
            :columns="columnasCitas"
            :data="citas"
            @editar="editarCita"
            @eliminar="eliminarCita"
          />
        </div>

        <!-- Historias Clínicas -->
        <div v-show="seccionActiva === 'historias'" class="section">
          <div class="content-header">
            <h2>Historias Clínicas</h2>
            <button class="btn-nuevo" @click="abrirModal('historias')">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd"/>
              </svg>
              Nueva Historia
            </button>
          </div>
          <DataTable
            :columns="columnasHistorias"
            :data="historias"
            @editar="editarHistoria"
            @eliminar="eliminarHistoria"
          />
        </div>
      </div>
    </div>

    <!-- Modal -->
    <ModalForm
      :is-open="modalAbierto"
      :titulo="modalTitulo"
      @cerrar="cerrarModal"
      @guardar="guardar"
    >
      <component :is="formularioActual" v-model="formData" :pacientes="pacientes" />
    </ModalForm>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import Sidebar from '@/components/Sidebar.vue'
import HeaderBar from '@/components/HeaderBar.vue'
import DataTable from '@/components/DataTable.vue'
import ModalForm from '@/components/ModalForm.vue'
import FormPacientePsic from '@/components/forms/FormPacientePsic.vue'
import FormCitaPsic from '@/components/forms/FormCitaPsic.vue'
import FormHistoria from '@/components/forms/FormHistoria.vue'

const router = useRouter()
const authStore = useAuthStore()

const seccionActiva = ref('dashboard')
const modalAbierto = ref(false)
const modalTitulo = ref('')
const tipoFormulario = ref('')
const itemEditando = ref(null)
const formData = ref({})

const pacientes = ref([
  { id: 1, nombre: 'Carlos', apellido: 'López', cedula: '1122334455', telefono: '0998765432' },
  { id: 2, nombre: 'Ahylyn', apellido: 'Martínez', cedula: '5544332211', telefono: '0976543210' }
])

const citas = ref([
  { id: 1, paciente: 'Carlos López', fecha: '2026-01-20', hora: '10:00', estado: 'Pendiente' },
  { id: 2, paciente: 'Ahylyn Martínez', fecha: '2026-01-21', hora: '14:00', estado: 'Confirmada' }
])

const historias = ref([
  { id: 1, paciente: 'Carlos López', diagnostico: 'Ansiedad', observaciones: 'Seguimiento mensual recomendado' },
  { id: 2, paciente: 'Ahylyn Martínez', diagnostico: 'Estrés académico', observaciones: 'Terapia cognitivo-conductual' }
])

const menuItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: '<path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>'
  },
  {
    id: 'pacientes',
    label: 'Pacientes',
    icon: '<path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>'
  },
  {
    id: 'citas',
    label: 'Citas Médicas',
    icon: '<path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd"/>'
  },
  {
    id: 'historias',
    label: 'Historias Clínicas',
    icon: '<path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/><path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>'
  }
]

const dashboardCards = [
  {
    id: 1,
    titulo: 'PACIENTES',
    seccion: 'pacientes',
    icon: '<svg fill="#0d47a1" width="35" height="35" viewBox="0 0 20 20"><path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/></svg>'
  },
  {
    id: 2,
    titulo: 'CITAS MÉDICAS',
    seccion: 'citas',
    icon: '<svg fill="#0d47a1" width="35" height="35" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd"/></svg>'
  },
  {
    id: 3,
    titulo: 'HISTORIAS CLÍNICAS',
    seccion: 'historias',
    icon: '<svg fill="#0d47a1" width="35" height="35" viewBox="0 0 20 20"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/><path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>'
  }
]

const columnasPacientes = [
  { key: 'nombre', label: 'Nombre' },
  { key: 'apellido', label: 'Apellido' },
  { key: 'cedula', label: 'Cédula' },
  { key: 'telefono', label: 'Teléfono' }
]

const columnasCitas = [
  { key: 'paciente', label: 'Paciente' },
  { key: 'fecha', label: 'Fecha' },
  { key: 'hora', label: 'Hora' },
  { key: 'estado', label: 'Estado' }
]

const columnasHistorias = [
  { key: 'paciente', label: 'Paciente' },
  { key: 'diagnostico', label: 'Diagnóstico' },
  { key: 'observaciones', label: 'Observaciones' }
]

const formularioActual = computed(() => {
  const forms = {
    pacientes: FormPacientePsic,
    citas: FormCitaPsic,
    historias: FormHistoria
  }
  return forms[tipoFormulario.value] || null
})

function cambiarSeccion(seccion) {
  seccionActiva.value = seccion
}

function abrirModal(tipo) {
  tipoFormulario.value = tipo
  itemEditando.value = null
  formData.value = {}

  const titulos = {
    pacientes: 'Nuevo Paciente',
    citas: 'Nueva Cita',
    historias: 'Nueva Historia Clínica'
  }

  modalTitulo.value = titulos[tipo]
  modalAbierto.value = true
}

function editarPaciente(index) {
  tipoFormulario.value = 'pacientes'
  itemEditando.value = index
  formData.value = { ...pacientes.value[index] }
  modalTitulo.value = 'Editar Paciente'
  modalAbierto.value = true
}

function editarCita(index) {
  tipoFormulario.value = 'citas'
  itemEditando.value = index
  formData.value = { ...citas.value[index] }
  modalTitulo.value = 'Editar Cita'
  modalAbierto.value = true
}

function editarHistoria(index) {
  tipoFormulario.value = 'historias'
  itemEditando.value = index
  formData.value = { ...historias.value[index] }
  modalTitulo.value = 'Editar Historia Clínica'
  modalAbierto.value = true
}

function guardar() {
  const datos = { ...formData.value }

  if (itemEditando.value !== null) {
    if (tipoFormulario.value === 'pacientes') {
      pacientes.value[itemEditando.value] = { ...pacientes.value[itemEditando.value], ...datos }
    } else if (tipoFormulario.value === 'citas') {
      citas.value[itemEditando.value] = { ...citas.value[itemEditando.value], ...datos }
    } else if (tipoFormulario.value === 'historias') {
      historias.value[itemEditando.value] = { ...historias.value[itemEditando.value], ...datos }
    }
  } else {
    datos.id = Date.now()
    if (tipoFormulario.value === 'pacientes') {
      pacientes.value.push(datos)
    } else if (tipoFormulario.value === 'citas') {
      citas.value.push(datos)
    } else if (tipoFormulario.value === 'historias') {
      historias.value.push(datos)
    }
  }

  cerrarModal()
}

function eliminarPaciente(index) {
  if (confirm('¿Está seguro de eliminar este registro?')) {
    pacientes.value.splice(index, 1)
  }
}

function eliminarCita(index) {
  if (confirm('¿Está seguro de eliminar este registro?')) {
    citas.value.splice(index, 1)
  }
}

function eliminarHistoria(index) {
  if (confirm('¿Está seguro de eliminar este registro?')) {
    historias.value.splice(index, 1)
  }
}

function cerrarModal() {
  modalAbierto.value = false
  formData.value = {}
  itemEditando.value = null
}

function cerrarSesion() {
  if (confirm('¿Está seguro de que desea cerrar sesión?')) {
    authStore.logout()
    router.push({ name: 'login' })
  }
}
</script>

<style scoped>
.psicologo-layout {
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

.dashboard-container {
  text-align: center;
}

.dashboard-header h2 {
  font-size: 24px;
  color: #333;
  margin-bottom: 20px;
}

.dashboard-header h2 span {
  color: #0d47a1;
}

.dashboard-image {
  width: 100%;
  max-height: 260px;
  object-fit: cover;
  border-radius: 12px;
  margin: 20px 0;
}

.dashboard-options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
}

.option-card {
  background: white;
  border-radius: 14px;
  padding: 25px;
  cursor: pointer;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s, box-shadow 0.3s;
}

.option-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
}

.option-icon {
  margin-bottom: 10px;
}

.option-card h3 {
  color: #333;
  font-size: 16px;
}

.content-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.content-header h2 {
  color: #0d47a1;
  font-size: 22px;
}

.btn-nuevo {
  background: #0d47a1;
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: background 0.3s;
}

.btn-nuevo:hover {
  background: #1976d2;
}

@media (max-width: 768px) {
  .dashboard-options {
    grid-template-columns: 1fr;
  }
}
</style>