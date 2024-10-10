import { defineStore } from "pinia";
import { Login, Register, SingleUser } from "../utils/data";
import { useToast } from 'vue-toast-notification';

export const useUserStore = defineStore("user", {
  state: () => ({
    id: "",
    first_name: "",
    email: "",
    api_token: "",
    role: "",
    role_id: "",
    chip: [],
    isLoggedIn: false,
  }),
  actions: {
    async userLogin(email: any, password: any) {
      const toast = useToast();
      try {
        localStorage.clear();
        let details = {
          email: email,
          password: password,
        };
        let result = await Login(details);
        if (result.statusCode === 200) {
          toast.success(result.message, { position: "top-right" });
          localStorage.setItem("token", result.access_token);
          localStorage.setItem("id", result.data.user.id);
          localStorage.setItem("user_name", result.data.user.first_name);
          localStorage.setItem("role_name", result.data.roleName.role_name);
          localStorage.setItem("isLoggedIn", "true");
          localStorage.setItem("role_id", result.data.user.role_id);
          this.$state.api_token = result.access_token;
          this.$state.email = result.data.user.email;
          this.$state.first_name = result.data.user.first_name;
          this.$state.id = result.data.user.id;
          this.$state.role = result.data.roleName.role_name;
          this.$state.role_id = result.data.user.role_id;
          this.$state.isLoggedIn = true;
        } else {
          console.log(result.message || result.error.response.data.message);
          // $toast.success(result.message, { position: "top-right" });
          // console.log("Error from store");
        }
      } catch (error:any) {
        toast.error(error.response.data.message, { position: "top-right" });
        console.log(error.response.data.message)
      }
    
    },

    async register(
      first_name: string,
      last_name: string,
      email: string,
      password: any,
      role_id: number,
      role_type: string
    ) {
      const toast = useToast();
      try {
        let userData = {
          first_name: first_name,
          last_name: last_name,
          email: email,
          password: password,
          role_id: role_id,
          role_type: role_type,
        };
        let result = await Register(userData);
        if (result.statusCode === 200) {
          toast.success(result.message, { position: "top-right" });
          localStorage.setItem("first_name", result.data.first_name);
          localStorage.setItem("last_name", result.data.last_name);
          localStorage.setItem("email", result.data.email);
          localStorage.setItem("password", result.data.password);
          localStorage.setItem("role_type", result.data.role_type);
          localStorage.setItem("role_id", result.data.role_id);
          navigateTo("/admin/login");
        } else {
          console.log(result.message || result.error.response.data.message);
        }
      } catch (error:any) {
        toast.error(error.response.data.message, { position: "top-right" });
        console.log(error.response.data.message)
      }
     
     
    },
    async getUser() {
      let id = localStorage.getItem("id");
      let token = localStorage.getItem("token");
      let res = await SingleUser(id, token);
      this.$state.id = res.data.user.id;
      this.$state.role_id = res.data.user.role_id;
      this.$state.role = res.data.roleName.role_name;
      this.$state.first_name = res.data.user.first_name;
      this.$state.email = res.data.user.email;
      this.$state.isLoggedIn = true;
      this.$state.api_token = res.token;
    },
    async logout() {
      localStorage.removeItem("token");
      localStorage.removeItem("id");
      localStorage.removeItem("role_id");
      localStorage.removeItem("user_name");
      localStorage.removeItem("role_name");
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("content");
      this.resetState();
    },

    async setChip(value:any) {
      this.$state.chip = value;
    },
    async getChip() {
     return this.$state.chip
    },

    resetState() {
      this.$state.id = "";
      this.$state.first_name = "";
      this.$state.email = "";
      this.$state.api_token = "";
      this.$state.role = "";
      this.$state.role_id = "";
      this.$state.isLoggedIn = false;
    },
    persist: true,
  },
});
