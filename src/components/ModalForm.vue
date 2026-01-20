<template>
  <Teleport to="body">
    <div v-if="isOpen" class="modal" @click.self="cerrar">
      <div class="modal-content">
        <div class="modal-header">
          <h3>{{ titulo }}</h3>
          <button class="close" @click="cerrar">&times;</button>
        </div>
        
        <div class="modal-body">
          <slot></slot>
        </div>
        
        <div class="modal-footer">
          <button class="btn-cancelar" @click="cerrar">Cancelar</button>
          <button class="btn-guardar" @click="$emit('guardar')">Guardar</button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
defineProps({
  isOpen: {
    type: Boolean,
    required: true
  },
  titulo: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['cerrar', 'guardar'])

function cerrar() {
  emit('cerrar')
}
</script>

<style scoped>
.modal {
  display: flex;
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  width: 90%;
  max-width: 500px;
  border-radius: 12px;
  max-height: 90vh;
  overflow-y: auto;
  animation: scaleIn 0.3s ease;
}

@keyframes scaleIn {
  from {
    transform: scale(0.85);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

.modal-header {
  padding: 20px;
  background: #2e7d32;
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-radius: 12px 12px 0 0;
}

.modal-header h3 {
  font-size: 18px;
  margin: 0;
}

.modal-header .close {
  background: transparent;
  border: none;
  color: white;
  font-size: 28px;
  cursor: pointer;
  line-height: 1;
  padding: 0;
}

.modal-body {
  padding: 25px;
}

.modal-footer {
  padding: 20px;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  border-top: 1px solid #eee;
}

.btn-cancelar {
  background: #757575;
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

.btn-guardar {
  background: #2e7d32;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
}

.btn-guardar:hover {
  background: #1b5e20;
}
</style>