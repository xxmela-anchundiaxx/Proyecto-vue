<template>
  <div>
    <div class="form-group">
      <label>Nombre *</label>
      <input
        type="text"
        v-model="localData.nombre"
        required
        placeholder="Nombre del paciente"
      />
    </div>

    <div class="form-group">
      <label>Apellido *</label>
      <input
        type="text"
        v-model="localData.apellido"
        required
        placeholder="Apellido del paciente"
      />
    </div>

    <div class="form-group">
      <label>Cédula *</label>
      <input
        type="text"
        v-model="localData.cedula"
        required
        maxlength="10"
        placeholder="10 dígitos"
        @input="validarNumero"
      />
    </div>

    <div class="form-group">
      <label>Fecha de Nacimiento *</label>
      <input
        type="date"
        v-model="localData.fechaNacimiento"
        required
      />
    </div>

    <div class="form-group">
      <label>Teléfono *</label>
      <input
        type="text"
        v-model="localData.telefono"
        required
        maxlength="10"
        placeholder="10 dígitos"
        @input="validarNumero"
      />
    </div>
  </div>
</template>

<script setup>
import { watch, reactive } from 'vue'

const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['update:modelValue'])

const localData = reactive({
  nombre: props.modelValue.nombre || '',
  apellido: props.modelValue.apellido || '',
  cedula: props.modelValue.cedula || '',
  fechaNacimiento: props.modelValue.fechaNacimiento || '',
  telefono: props.modelValue.telefono || ''
})

function validarNumero(event) {
  event.target.value = event.target.value.replace(/\D/g, '')
}

watch(localData, (newValue) => {
  emit('update:modelValue', { ...newValue })
}, { deep: true })
</script>

<style scoped>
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

.form-group input {
  width: 100%;
  padding: 10px 12px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 14px;
  transition: border-color 0.3s;
}

.form-group input:focus {
  outline: none;
  border-color: #2e7d32;
}
</style>