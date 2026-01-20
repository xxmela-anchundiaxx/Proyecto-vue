<template>
  <div class="admin-layout">
    <Sidebar
      gradient="linear-gradient(180deg, #1b5e20, #2e7d32)"
      icon-color="#1b5e20"
      icon-text="MA"
      menu-title="GESTIONAR DATOS"
      :menu-items="menuItems"
      :seccion-activa="seccionActiva"
      @cambiar-seccion="cambiarSeccion"
      @cerrar-sesion="cerrarSesion"
    />

    <div class="main-content">
      <HeaderBar
        titulo="PANEL DE ADMINISTRACIÓN"
        :user-name="authStore.userName"
        background-color="white"
        text-color="#2e7d32"
      />

      <div class="content">
        <!-- Dashboard -->
        <div v-show="seccionActiva === 'dashboard'" class="section">
          <div class="dashboard-container">
            <div class="dashboard-header">
              <h2>Bienvenido! a <span>Bienestar Universitario ULEAM</span></h2>
            </div>
            <img src="/medico.jpg" alt="Clínica" class="dashboard-image" />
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

        <!-- Especialidades -->
        <div v-show="seccionActiva === 'especialidades'" class="section">
          <div class="content-header">
            <h2>Especialidades</h2>
            <button class="btn-nuevo" @click="abrirModal('especialidades')">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd"/>
              </svg>
              Nueva Especialidad
            </button>
          </div>
          <DataTable
            :columns="columnasEspecialidades"
            :data="especialidades"
            @editar="editarEspecialidad"
            @eliminar="eliminarEspecialidad"
          />
        </div>

        <!-- Médicos -->
        <div v-show="seccionActiva === 'medicos'" class="section">
          <div class="content-header">
            <h2>Médicos</h2>
            <button class="btn-nuevo" @click="abrirModal('medicos')">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd"/>
              </svg>
              Nuevo Médico
            </button>
          </div>
          <DataTable
            :columns="columnasMedicos"
            :data="medicos"
            @editar="editarMedico"
            @eliminar="eliminarMedico"
          />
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
      </div>
    </div>

    <!-- Modal -->
    <ModalForm
      :is-open="modalAbierto"
      :titulo="modalTitulo"
      @cerrar="cerrarModal"
      @guardar="guardar"
    >
      <component :is="formularioActual" v-model="formData" :especialidades="especialidades" :medicos="medicos" :pacientes="pacientes" />
    </ModalForm>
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
import ModalForm from '@/components/ModalForm.vue'
import FormEspecialidad from '@/components/forms/FormEspecialidad.vue'
import FormMedico from '@/components/forms/FormMedico.vue'
import FormPaciente from '@/components/forms/FormPaciente.vue'
import FormCita from '@/components/forms/FormCita.vue'

const router = useRouter()
const authStore = useAuthStore()

const seccionActiva = ref('dashboard')
const modalAbierto = ref(false)
const modalTitulo = ref('')
const tipoFormulario = ref('')
const itemEditando = ref(null)
const formData = ref({})

const especialidades = ref([])
const medicos = ref([])
const pacientes = ref([])
const citas = ref([])

const menuItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: '<path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>'
  },
  {
    id: 'especialidades',
    label: 'Especialidades',
    icon: '<path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"/>'
  },
  {
    id: 'medicos',
    label: 'Médicos',
    icon: '<path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/><path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>'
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
  }
]

const dashboardCards = [
  {
    id: 1,
    titulo: 'ESPECIALIDADES',
    seccion: 'especialidades',
    icon: '<svg fill="#2e7d32" width="35" height="35" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"/></svg>'
  },
  {
    id: 2,
    titulo: 'MÉDICOS',
    seccion: 'medicos',
    icon: '<svg fill="#2e7d32" width="35" height="35" viewBox="0 0 20 20"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/><path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>'
  },
  {
    id: 3,
    titulo: 'PACIENTES',
    seccion: 'pacientes',
    icon: '<svg fill="#2e7d32" width="35" height="35" viewBox="0 0 20 20"><path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/></svg>'
  },
  {
    id: 4,
    titulo: 'CITAS MÉDICAS',
    seccion: 'citas',
    icon: '<svg fill="#2e7d32" width="35" height="35" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd"/></svg>'
  }
]

const columnasEspecialidades = [
  { key: 'nombre', label: 'Nombre' },
  { key: 'descripcion', label: 'Descripción' }
]

const columnasMedicos = [
  { key: 'nombre', label: 'Nombre' },
  { key: 'apellido', label: 'Apellido' },
  { key: 'cedula', label: 'Cédula' },
  { key: 'especialidad', label: 'Especialidad' },
  { key: 'telefono', label: 'Teléfono' }
]

const columnasPacientes = [
  { key: 'nombre', label: 'Nombre' },
  { key: 'apellido', label: 'Apellido' },
  { key: 'cedula', label: 'Cédula' },
  { key: 'fechaNacimiento', label: 'Fecha Nacimiento' },
  { key: 'telefono', label: 'Teléfono' }
]

const columnasCitas = [
  { key: 'paciente', label: 'Paciente' },
  { key: 'medico', label: 'Médico' },
  { key: 'fecha', label: 'Fecha' },
  { key: 'hora', label: 'Hora' },
  { key: 'estado', label: 'Estado' }
]

const formularioActual = computed(() => {
  const forms = {
    especialidades: FormEspecialidad,
    medicos: FormMedico,
    pacientes: FormPaciente,
    citas: FormCita
  }
  return forms[tipoFormulario.value] || null
})

onMounted(() => {
  cargarDatos()
})

function cargarDatos() {
  especialidades.value = API.obtenerEspecialidades()
  medicos.value = API.obtenerMedicos()
  pacientes.value = API.obtenerPacientes()
  citas.value = API.obtenerCitas()
}

function cambiarSeccion(seccion) {
  seccionActiva.value = seccion
}

function abrirModal(tipo) {
  tipoFormulario.value = tipo
  itemEditando.value = null
  formData.value = {}
  
  const titulos = {
    especialidades: 'Nueva Especialidad',
    medicos: 'Nuevo Médico',
    pacientes: 'Nuevo Paciente',
    citas: 'Nueva Cita'
  }
  
  modalTitulo.value = titulos[tipo]
  modalAbierto.value = true
}

function editarEspecialidad(index) {
  tipoFormulario.value = 'especialidades'
  itemEditando.value = index
  formData.value = { ...especialidades.value[index] }
  modalTitulo.value = 'Editar Especialidad'
  modalAbierto.value = true
}

function editarMedico(index) {
  tipoFormulario.value = 'medicos'
  itemEditando.value = index
  formData.value = { ...medicos.value[index] }
  modalTitulo.value = 'Editar Médico'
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

function guardar() {
  const acciones = {
    especialidades: {
      agregar: API.agregarEspecialidad,
      actualizar: API.actualizarEspecialidad
    },
    medicos: {
      agregar: API.agregarMedico,
      actualizar: API.actualizarMedico
    },
    pacientes: {
      agregar: API.agregarPaciente,
      actualizar: API.actualizarPaciente
    },
    citas: {
      agregar: API.agregarCita,
      actualizar: API.actualizarCita
    }
  }

  if (itemEditando.value !== null) {
    acciones[tipoFormulario.value].actualizar(itemEditando.value, formData.value)
  } else {
    acciones[tipoFormulario.value].agregar(formData.value)
  }

  cerrarModal()
  cargarDatos()
}

function eliminarEspecialidad(index) {
  if (confirm('¿Está seguro de eliminar este registro?')) {
    API.eliminarEspecialidad(index)
    cargarDatos()
  }
}

function eliminarMedico(index) {
  if (confirm('¿Está seguro de eliminar este registro?')) {
    API.eliminarMedico(index)
    cargarDatos()
  }
}

function eliminarPaciente(index) {
  if (confirm('¿Está seguro de eliminar este registro?')) {
    API.eliminarPaciente(index)
    cargarDatos()
  }
}

function eliminarCita(index) {
  if (confirm('¿Está seguro de eliminar este registro?')) {
    API.eliminarCita(index)
    cargarDatos()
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
.admin-layout {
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
  color: #2e7d32;
}

.dashboard-image {
  width: 100%;
  max-height: 280px;
  object-fit: cover;
  border-radius: 12px;
  margin: 20px 0;
}

.dashboard-options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  margin-top: 30px;
}

.option-card {
  background: white;
  border-radius: 14px;
  padding: 30px;
  cursor: pointer;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s, box-shadow 0.3s;
}

.option-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
}

.option-icon {
  margin-bottom: 15px;
}

.option-card h3 {
  color: #333;
  font-size: 16px;
}

.content-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.content-header h2 {
  color: #2e7d32;
  font-size: 22px;
}

.btn-nuevo {
  background: #2e7d32;
  color: white;
  border: none;
  padding: 10px 18px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: background 0.3s;
}

.btn-nuevo:hover {
  background: #1b5e20;
}

@media (max-width: 768px) {
  .dashboard-options {
    grid-template-columns: 1fr;
  }
}
</style>