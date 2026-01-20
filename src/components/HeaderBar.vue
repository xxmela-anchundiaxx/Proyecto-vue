<template>
  <div class="header" :style="headerStyle">
    <h1>{{ titulo }}</h1>
    <div class="header-right">
      <div class="user-info" :style="userInfoStyle">
        <img :src="userAvatar" alt="Usuario" class="user-avatar" />
        <span>{{ userName }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  titulo: {
    type: String,
    required: true
  },
  userName: {
    type: String,
    required: true
  },
  userAvatar: {
    type: String,
    default: '/foto-formal.jpg'
  },
  backgroundColor: {
    type: String,
    default: 'white'
  },
  textColor: {
    type: String,
    default: '#2e7d32'
  }
})

const headerStyle = computed(() => ({
  background: props.backgroundColor
}))

const userInfoStyle = computed(() => ({
  color: props.textColor
}))
</script>

<style scoped>
.header {
  height: 65px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 25px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.header h1 {
  font-size: 18px;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 15px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2px solid currentColor;
  object-fit: cover;
}

@media (max-width: 768px) {
  .header h1 {
    font-size: 16px;
  }
  
  .user-info span {
    display: none;
  }
}
</style>