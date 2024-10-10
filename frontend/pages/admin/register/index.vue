<template>
  <div
    class="d-flex col-md-12 py-5 mx-auto"
    style="justify-content: center; align-items: center"
  >
    <form
      class="text-center"
      style="
        margin-top: 80px;
        border: 1px solid black;
        padding: 50px;
        border-radius: 10px;
        background-color: rgba(0, 0, 0, 0.25);
      "
      name="add_page"
      id="add_page"
      method="post"
    >
      <div class="mb-3">
        <input
          class="form-control me-2"
          type="text"
          placeholder="First Name"
          aria-label="First Name"
          v-model="first_name"
          autofocus
        />
      </div>
      <div class="mb-3">
        <input
          class="form-control me-2"
          type="text"
          placeholder="Last Name"
          aria-label="Last Name"
          v-model="last_name"
        />
      </div>

      <div class="mb-3">
        <input
          class="form-control me-2"
          type="email"
          placeholder="Email"
          aria-label="Email"
          v-model="email"
        />
      </div>
      <div class="mb-3">
        <input
          class="form-control me-2"
          type="password"
          placeholder="Password"
          aria-label="Password"
          v-model="password"
        />
      </div>
      <div class="mb-3">
        <select
          class="dropdown form-control me-2"
          placeholder="Role Id"
          v-model="role_id"
        >
          <option value="">- Select Role -</option>
          <option value="4">HR</option>
        </select>
      </div>
      <div class="mb-3">
        <select class="dropdown form-control me-2" v-model="role_type">
          <option value="">- Select Role Type -</option>
          <option value="AUTHOR">AUTHOR</option>
          <option value="EDITOR">EDITOR</option>
        </select>
      </div>
      <div class="mb-1">
        <button
          type="button"
          class="btn btn-success"
          @click.prevent="Register()"
        >
          Login
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { useUserStore } from "~~/stores/user";
const userStore = useUserStore();
definePageMeta({
  middleware: "is-logged-in",
});

let email = "";
let password = "";
let first_name = "";
let last_name = "";
let role_id = "";
let role_type = "";

const Register = async () => {
  try {
    await userStore.register(
      first_name,
      last_name,
      email,
      password,
      role_id,
      role_type
    );
  } catch (error) {
    console.log("Error");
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
