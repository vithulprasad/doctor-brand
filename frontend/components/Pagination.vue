<template>
  <div class="pagination">
    <button @click="prevPage" :disabled="currentPage === 1">Previous</button>
    <span>{{ currentPage }}</span>
    <button @click="nextPage" :disabled="currentPage === totalPages">Next</button>

    <label>Items per page:</label>
    <select  @change="changeItemsPerPage">
      <option v-for="option in itemsPerPageOptions" :key="option" :value="option">
        {{ option }}
      </option>
    </select>
  </div>
</template>

<script setup>
const { currentPage, totalPages, itemsPerPage, itemsPerPageOptions, changeItemsPerPage } = defineProps(['currentPage', 'totalPages','itemsPerPage','changePage','itemsPerPageOptions','changeItemsPerPage']);
const emit = defineEmits();

function nextPage() {
  if (currentPage < totalPages) {
    emit('pageChange', currentPage + 1);
  }
}

function prevPage() {
  if (currentPage > 1) {
    emit('pageChange', currentPage - 1);
  }
}

// function changeItemsPerPage(event) {
//   emit('itemsPerPageChange', parseInt(event.target.value, 10));
// }
</script>

<style scoped>
.pagination {
  margin-top: 20px;
  display: flex;
  justify-content: space-between;
}

/* Add your styles for grid and grid items as needed */
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* Adjust based on your design */
  grid-gap: 10px; /* Adjust based on your design */
}

.grid-item {
  border: 1px solid #ddd;
  padding: 10px;
  text-align: center;
}
</style>
