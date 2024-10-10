<template>
  <div>
    <div class="d-flex col-md-12 py-5 mx-auto" style="justify-content: center; align-items: center">
      <form class="text-center" style="
          margin-top: 100px;
          border: 0.5px solid rgb(98, 97, 97);
          padding: 50px;
          border-radius: 5px;
          width: 450px;
          height: 450px;
        " name="login_page" id="login_page" method="post">
        <div class="mb-3">
          <Icon style="
              border: 0.5px solid rgb(110, 109, 109);
              border-radius: 50%;
              padding: 10px;
            " name="carbon:user-filled" class="icon-size ms-2" color="gray" size="100px" />
        </div>

        <div class="mb-3">
          <h5>Login to visit site</h5>
        </div>

        <div class="mb-3">
          <input class="form-control me-2" type="email" placeholder="Email" aria-label="Email" v-model="email"
            autofocus />
        </div>
        <div class="mb-3">
          <input class="form-control me-2" type="password" placeholder="Password" aria-label="Password"
            v-model="password" />
        </div>

        <div class="mb-1">
          <button type="button" class="form-control me-2" style="background-color: rgb(70, 174, 70)"
            @click.prevent="Login()">
            Log in
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
  import { useUserStore } from "~~/stores/user";
  const { $toast } = useNuxtApp();
  const userStore = useUserStore();
  definePageMeta({
    middleware: "is-logged-in",
  });

  let email = "";
  let password = "";

  const Login = async () => {
    try {
      await userStore.userLogin(email, password);

      //  $toast.success(userStore.message, { position: "top-right" });
      const token = window?.localStorage?.getItem("token");
      if (token) {
        navigateTo("/admin", { replace: true });
        axios.defaults.headers.common["Authorization"] =
          "Bearer " + userStore.api_token;
      }
    } catch (error) {
      // $toast.error(localStorage.getItem("message"), { position: "top-right" });
      // console.log("Error from login page");
    }
  };
</script>

<style scoped>
  header,
  h2 {
    margin-bottom: 20px;
  }

  .modal-content {
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .icon-size {
    font-size: 40px;
  }
</style>