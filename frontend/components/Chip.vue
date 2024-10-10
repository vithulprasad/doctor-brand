<template>
  <div class="">

    <Chips v-if="props.data" v-model="props.data" separator="," @remove="handleRemove" @add="handleAdd"/>
    <Chips v-else v-model="value" separator="," />
    <!-- <p>{{ data }}</p> -->
  </div>
</template>

<script setup>
import { ref } from "vue";
import { defineProps,onMounted } from "vue";
import { useUserStore } from "~~/stores/user";
const userStore = useUserStore();
let props = defineProps(["data"]);
let value = ref();
userStore.setChip(value);
const fetchData = async () => {
  if (props.data) {
    value = props.data
  }
};
fetchData();
onMounted(async()=>{
  await fetchData();
})
const handleAdd =(e)=> {
  let lastElement = e.value[e.value.length - 1];
  console.log(lastElement)
    if (lastElement && !props.data.includes(lastElement)) {
      props.data.push(lastElement);
      userStore.setChip(props.data);
    }
  }
  const handleRemove=(e)=> {
    console.log(e.value.toString())
    const index = props.data.indexOf(e.value.toString());
    console.log(index)
    if (index !== -1) {
      props.data.splice(index, 1);
      userStore.setChip(props.data);
    }
  }
</script>
