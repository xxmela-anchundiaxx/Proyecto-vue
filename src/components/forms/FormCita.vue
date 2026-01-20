<template>
  <div>
    <div class="form-group">
      <label>Paciente *</label>
      <select v-model="localData.paciente" required>
        <option value="">Seleccione...</option>
        <option
          v-for="pac in pacientes"
          :key="pac.id"
          :value="`${pac.nombre} ${pac.apellido}`"
        >
          {{ pac.nombre }} {{ pac.apellido }}
        </option>
      </select>
    </div>

    <div class="form-group">
      <label>Médico *</label>
      <select v-model="localData.medico" required>
        <option value="">Seleccione...</option>
        <option
          v-for="med in medicos"
          :key="med.id"
          :value="`${med.nombre} ${med.apellido}`"
        >
          {{ med.nombre }} {{ med.apellido }}
        </option>
      </select>
    </div>

    <div class="form-group">
      <label>Fecha *</label>
      <input
        type="date"
        v-model="localData.fecha"
        required
      />
    </div>

    <div class="form-group">
      <label>Hora *</label>
      <input
        type="time"
        v-model="localData.hora"
        required
      />
    </div>

    <div class="form-group">
      <label>Estado *</label>
      <select v-model="localData.estado" required>
        <option value="">Seleccione...</option>
        <option value="Pendiente">Pendiente</option>
        <option value="Confirmada">Confirmada</option>
        <option value="Cancelada">Cancelada</option>
        <option value="Completada">Completada</option>
      </select>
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
  pacientes: {
    type: Array,
    default: () => []
  },
  medicos: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update:modelValue'])

const localData = reactive({
  paciente: props.modelValue.paciente || '',
  medico: props.modelValue.medico || '',
  fecha: props.modelValue.fecha || '',
  hora: props.modelValue.hora || '',
  estado: props.modelValue.estado || ''
})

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