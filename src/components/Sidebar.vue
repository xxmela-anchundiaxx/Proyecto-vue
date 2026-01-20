<template>
  <div class="sidebar" :style="{ background: gradient }">
    <div class="logo">
      <div class="logo-icon" :style="{ color: iconColor }">{{ iconText }}</div>
      <div class="logo-text">
        <h2>ULEAM</h2>
        <p>General Anchundia</p>
      </div>
    </div>

    <div class="menu-section">
      <div class="menu-title">{{ menuTitle }}</div>
      <div
        v-for="item in menuItems"
        :key="item.id"
        class="menu-item"
        :class="{ active: seccionActiva === item.id }"
        @click="$emit('cambiar-seccion', item.id)"
      >
        <svg fill="currentColor" viewBox="0 0 20 20" v-html="item.icon"></svg>
        <span>{{ item.label }}</span>
      </div>
      
      <div class="menu-item" @click="$emit('cerrar-sesion')">
        <svg fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clip-rule="evenodd"/>
        </svg>
        <span>Cerrar Sesión</span>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  gradient: {
    type: String,
    required: true
  },
  iconColor: {
    type: String,
    required: true
  },
  iconText: {
    type: String,
    required: true
  },
  menuTitle: {
    type: String,
    required: true
  },
  menuItems: {
    type: Array,
    required: true
  },
  seccionActiva: {
    type: String,
    required: true
  }
})

defineEmits(['cambiar-seccion', 'cerrar-sesion'])
</script>

<style scoped>
.sidebar {
  width: 260px;
  color: white;
  display: flex;
  flex-direction: column;
}

.logo {
  display: flex;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.logo-icon {
  background: white;
  width: 45px;
  height: 45px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  margin-right: 12px;
  font-size: 13px;
}

.logo-text h2 {
  font-size: 18px;
}

.logo-text p {
  font-size: 12px;
  opacity: 0.8;
}

.menu-section {
  margin-top: 20px;
}

.menu-title {
  font-size: 11px;
  opacity: 0.7;
  padding: 10px 20px;
  text-transform: uppercase;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 20px;
  cursor: pointer;
  transition: 0.3s;
}

.menu-item svg {
  width: 20px;
  height: 20px;
}

.menu-item:hover,
.menu-item.active {
  background: rgba(0, 0, 0, 0.25);
}

@media (max-width: 768px) {
  .sidebar {
    width: 200px;
  }
}
</style>