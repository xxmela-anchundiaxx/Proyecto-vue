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
      <label>Diagnóstico *</label>
      <input
        type="text"
        v-model="localData.diagnostico"
        required
        placeholder="Ej: Ansiedad"
      />
    </div>

    <div class="form-group">
      <label>Observaciones *</label>
      <textarea
        v-model="localData.observaciones"
        required
        placeholder="Observaciones y recomendaciones"
        rows="4"
      ></textarea>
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
  }
})

const emit = defineEmits(['update:modelValue'])

const localData = reactive({
  paciente: props.modelValue.paciente || '',
  diagnostico: props.modelValue.diagnostico || '',
  observaciones: props.modelValue.observaciones || ''
})

watch(localData, (newValue) => {
  emit('update:modelValue', { ...newValue })
}, { deep: true })
</script>

<style scoped>
.form-group {
  margin-bottom: 12px;
}

.form-group label {
  display: block;
  font-size: 13px;
  font-weight: bold;
  margin-bottom: 5px;
  color: #333;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 8px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 14px;
}

.form-group textarea {
  resize: vertical;
  min-height: 80px;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #0d47a1;
}
</style>