<template>
  <div>
    <div class="form-group">
      <label>Nombre *</label>
      <input
        type="text"
        v-model="localData.nombre"
        required
        placeholder="Ej: Psicología Clínica"
      />
    </div>
    
    <div class="form-group">
      <label>Descripción *</label>
      <input
        type="text"
        v-model="localData.descripcion"
        required
        placeholder="Ej: Atención psicológica..."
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
  descripcion: props.modelValue.descripcion || ''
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
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 10px 12px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 14px;
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #2e7d32;
}
</style>