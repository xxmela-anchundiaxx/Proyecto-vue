<template>
  <div>
    <div class="form-group">
      <label>Nombre *</label>
      <input
        type="text"
        v-model="localData.nombre"
        required
        placeholder="Nombre del médico"
      />
    </div>

    <div class="form-group">
      <label>Apellido *</label>
      <input
        type="text"
        v-model="localData.apellido"
        required
        placeholder="Apellido del médico"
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
      <label>Especialidad *</label>
      <select v-model="localData.especialidad" required>
        <option value="">Seleccione...</option>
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
  },
  especialidades: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update:modelValue'])

const localData = reactive({
  nombre: props.modelValue.nombre || '',
  apellido: props.modelValue.apellido || '',
  cedula: props.modelValue.cedula || '',
  especialidad: props.modelValue.especialidad || '',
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
  border-color: #2e7d32;
}
</style>