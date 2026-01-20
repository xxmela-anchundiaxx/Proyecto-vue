// src/services/api.js
class APIService {
  constructor() {
    this.storageKey = 'datosULEAM'
    this.inicializar()
  }

  inicializar() {
    if (!localStorage.getItem(this.storageKey)) {
      const datosIniciales = {
        usuarios: [
          {
            id: 1,
            correo: "melanie@uleam.com",
            password: "Melanie123",
            rol: "admin",
            nombre: "Melanie",
            apellido: "Anchundia",
            foto: "foto formal.jpg"
          },
          {
            id: 2,
            correo: "psicologo@uleam.com",
            password: "Psicolo123",
            rol: "psicologo",
            nombre: "Dr. Juan",
            apellido: "Pérez",
            foto: "foto formal.jpg"
          },
          {
            id: 3,
            correo: "estudiante@uleam.com",
            password: "Student123",
            rol: "estudiante",
            nombre: "Carlos",
            apellido: "López",
            cedula: "1122334455",
            foto: "foto formal.jpg"
          }
        ],
        especialidades: [
          { id: 1, nombre: "Psicología Clínica", descripcion: "Atención psicológica para problemas clínicos" },
          { id: 2, nombre: "Psicología Mental", descripcion: "Tratamiento de salud mental y emocional" },
          { id: 3, nombre: "Psicología Social", descripcion: "Intervención en problemas sociales y grupales" }
        ],
        medicos: [],
        pacientes: [],
        citas: [],
        historiasClinicas: []
      }
      localStorage.setItem(this.storageKey, JSON.stringify(datosIniciales))
    }
  }

  obtenerDatos() {
    return JSON.parse(localStorage.getItem(this.storageKey))
  }

  validarUsuario(correo, password) {
    const datos = this.obtenerDatos()
    return datos.usuarios.find(
      u => u.correo === correo && u.password === password
    )
  }
}

export const API = new APIService()