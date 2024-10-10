<template>
    <div>
        <select @change="handleChange" >
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
        </select>
      <ul>
        <li v-for="item in currentPageItems" :key="item.id">{{ item.file }}</li>
      </ul>
  
      <div>
        <button @click="changePage(currentPage - 1)" :disabled="currentPage === 1">
          Previous
        </button>
        <span>{{ currentPage }} / {{ totalPages }}</span>
        <button @click="changePage(currentPage + 1)" :disabled="currentPage === totalPages">
          Next
        </button>
      </div>
    </div>
  </template>

<script setup>
import { ref, computed } from 'vue';
let itemsPerPage = ref(10);
const dataArray = ref([]);
const fetchData = async() => {
    let token = localStorage.getItem("token");
      await AllAssets(token).then((res) => {
        dataArray.value = res.data;
      });
};
const handleChange = (e) => {
   return itemsPerPage.value = e.target.value
};
fetchData()
// Define the number of items to show per page

console.log(itemsPerPage.value)
// Calculate the total number of pages
const totalPages = computed(() => Math.ceil(dataArray.value.length / itemsPerPage.value));
console.log(totalPages)
// Define a computed property to get the current page items
const currentPageItems = computed(() => {
  const startIndex = (currentPage.value - 1) * itemsPerPage.value;
  const endIndex = startIndex + itemsPerPage.value;
  return dataArray.value.slice(startIndex, endIndex);
});

// Define a ref for the current page
const currentPage = ref(1);

// Function to change the current page
const changePage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page;
  }
};
</script>
  