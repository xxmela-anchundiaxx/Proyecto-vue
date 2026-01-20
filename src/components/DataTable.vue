<template>
  <div class="table-container">
    <table>
      <thead>
        <tr>
          <th v-for="column in columns" :key="column.key">
            {{ column.label }}
          </th>
          <th v-if="showActions">Opciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="data.length === 0">
          <td :colspan="columns.length + (showActions ? 1 : 0)" class="no-results">
            {{ noDataMessage }}
          </td>
        </tr>
        <tr v-else v-for="(item, index) in data" :key="index">
          <td v-for="column in columns" :key="column.key">
            {{ item[column.key] }}
          </td>
          <td v-if="showActions">
            <button
              v-if="showEdit"
              class="btn-editar"
              @click="$emit('editar', index)"
            >
              Editar
            </button>
            <button
              v-if="showDelete"
              class="btn-eliminar"
              @click="$emit('eliminar', index)"
            >
              Eliminar
            </button>
            <slot name="actions" :item="item" :index="index"></slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
defineProps({
  columns: {
    type: Array,
    required: true
  },
  data: {
    type: Array,
    required: true
  },
  showActions: {
    type: Boolean,
    default: true
  },
  showEdit: {
    type: Boolean,
    default: true
  },
  showDelete: {
    type: Boolean,
    default: true
  },
  noDataMessage: {
    type: String,
    default: 'No hay datos disponibles'
  }
})

defineEmits(['editar', 'eliminar'])
</script>

<style scoped>
.table-container {
  overflow-x: auto;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

table {
  width: 100%;
  border-collapse: collapse;
}

th {
  background: #f5f5f5;
  color: #666;
  padding: 12px;
  text-align: left;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
}

td {
  padding: 12px;
  border-bottom: 1px solid #eee;
  font-size: 14px;
}

tr:hover {
  background: #fafafa;
}

.no-results {
  padding: 30px;
  color: #999;
  text-align: center;
}

.btn-editar {
  background: #1976d2;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
  margin-right: 5px;
}

.btn-editar:hover {
  background: #1565c0;
}

.btn-eliminar {
  background: #d32f2f;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
}

.btn-eliminar:hover {
  background: #c62828;
}

@media (max-width: 768px) {
  table {
    font-size: 12px;
  }
  
  th, td {
    padding: 8px;
  }
}
</style>