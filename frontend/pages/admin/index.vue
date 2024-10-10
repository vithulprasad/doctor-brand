<template>
  <h1>Dashboard</h1>
</template>

<script>
  export default {
    middleware: "auth",
    name: "Index",
    mounted() {
      let token = localStorage.getItem("token");
      const expiry = JSON.parse(atob(token.split(".")[1])).exp;
      let check = Math.floor(new Date().getTime() / 1000) >= expiry;
      // console.log(token);
      // console.log(check);
      if (!token || check === true) {
        // console.log('if');
        navigateTo("/admin/login");
        localStorage.clear()
      } else {
      }
    },
    methods: {

    },
  };
</script>