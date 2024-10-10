<template>
    <div class="col-11 mx-auto py-4">
      <div class="row w-100 d-flex justify-content-between">
        <p class="fs-1 fw-bold w-auto">Users</p>
        <div class="widget-group w-auto d-flex">
          <button class="btn btn-success btn-sm my-auto" @click="addPage()">
            Create a User
          </button>
        </div>
      </div>

      <EasyDataTable :headers="headers" :items="items">
        <template #item-id="item">
          <Icon name="mdi:eye" class="icon-size" color="green" @click="viewUser(item.id)" style="cursor: pointer;" />
          <Icon name="uil:edit" class="icon-size ms-2" color="blue" @click="editPage(item.id)"
            style="cursor: pointer;" />

          <Icon v-if="item.status === active ? true : ''" name="ic:round-airplanemode-inactive" class="icon-size ms-2"
            color="red" @click="UserStatus(item.id, inactive)" style="cursor: pointer;" />
          <Icon v-else name="ic:twotone-airplanemode-active" class="icon-size ms-2" color="orange"
            @click="UserStatus(item.id, active)" style="cursor: pointer;" />
        </template>
      </EasyDataTable>
      <Modal :show='showaddpage' :showClose='modalview' fullscreen="fullscreen">
        <template #header></template>
        <slot>
          <div class="col-md-6 py-5 mx-auto">
            <h1 class="mb-3">Create a user</h1>
            <form name="user_page" style="border: 0.2px solid black;padding: 40px;" id="user_page" method="post">
              <div class="mb-3">
                <label class="form-label">First Name</label>
                <input class="form-control me-2" type="text" aria-label="First Name" v-model="first_name" autofocus />
              </div>
              <div class="mb-3">
                <label class="form-label">Last Name</label>
                <input class="form-control me-2" type="text" aria-label="Last Name" v-model="last_name" />
              </div>

              <div class="mb-3">
                <label class="form-label">Email</label>
                <input class="form-control me-2" type="email" aria-label="Email" v-model="email" />
              </div>

              <div class="mb-3">
                <label class="form-label">Role</label>
                <select class="dropdown form-control me-2" v-model="role_id">
                  <option value="">- Select Role -</option>
                  <option v-for="roles in roleList" :key="roles.id" :value="roles.id">
                    {{ roles.role_name }}
                  </option>
                </select>
              </div>
              <div class="mb-3">
                <label class="form-label">Role Type</label>
                <select class="dropdown form-control me-2" v-model="role_type">
                  <option value="">- Select Role Type -</option>
                  <option value="AUTHOR">AUTHOR</option>
                  <option value="EDITOR">EDITOR</option>
                </select>
              </div>
              <div class="mb-1">
                <button type="button" style="background-color:rgb(73, 192, 73)" class="btn" @click.prevent="Register()">
                  Create user
                </button>
              </div>
            </form>
          </div>
        </slot>
      </Modal>
      <Modal :show='userViewShow' :showClose='userViewHide' fullscreen="fullscreen">
        <template #header></template>
        <slot>
          <div class="col-md-6 py-5 mx-auto">
            <h1 class="mb-3">User details</h1>
            <form name="userview_page" style="border: 0.2px solid black;padding: 40px;" id="userview_page"
              method="post">
              <div class="row mb-3">
                <p> <b>First Name :</b> {{ item?.user?.first_name }}</p>
              </div>
              <div class="row mb-3">
                <p> <b>Last Name :</b> {{ item?.user?.last_name }}</p>
              </div>
              <div class="row mb-3">
                <p> <b>Email :</b> {{ item?.user?.email }}</p>
              </div>
              <div class="row mb-3">
                <p style="text-transform: capitalize;"> <b> Role :</b> {{ item?.roleName?.role_name }}</p>
              </div>
              <div class="row mb-3">
                <p> <b>Role Type :</b> {{ item?.user?.role_type }}</p>
              </div>
              <div class="mb-1">
                <button class="btn btn-warning" :show="userViewShow" :showClose="userViewHide">
                  Back
                </button>
              </div>
            </form>
          </div>
        </slot>
      </Modal>
      <Modal :show='userEditShow' :showClose='userEditHide' fullscreen="fullscreen">
        <template #header></template>
        <slot>
          <div class="col-md-6 py-5 mx-auto">
            <h1 class="mb-3">User details</h1>
            <form name="useredit_page" style="border: 0.2px solid black;padding: 40px;" id="useredit_page"
              method="post">
              <div class="mb-3">
                <label class="form-label">First Name</label>
                <input class="form-control me-2" type="text" placeholder="First Name" aria-label="First Name"
                  v-model="editData.first_name" />
              </div>
              <div class="mb-3">
                <label class="form-label">Last Name</label>
                <input class="form-control me-2" type="text" placeholder="Last Name" aria-label="Last Name"
                  v-model="editData.last_name" />
              </div>

              <div class="mb-3">
                <label class="form-label">Email</label>
                <input class="form-control me-2" type="email" placeholder="Email" aria-label="Email"
                  v-model="editData.email" />
              </div>

              <div class="mb-3">
                <label class="form-label">Role</label>
                <select class="dropdown form-control me-2" placeholder="Role Id" v-model="editData.role_id">
                  <option value="">- Select Role -</option>
                  <option v-for="roles in roleList" :key="roles.id" :value="roles.id">
                    {{ roles.role_name }}
                  </option>
                </select>
              </div>
              <div class="mb-3">
                <label class="form-label">Role Type</label>
                <select class="dropdown form-control me-2" v-model="editData.role_type">
                  <option value="">- Select Role Type -</option>
                  <option value="AUTHOR">AUTHOR</option>
                  <option value="EDITOR">EDITOR</option>
                </select>
              </div>
              <div class="mb-1">
                <!-- <button
                          class="btn btn-warning"
                          :show="userEditShow"
                          :showClose="userEditHide"
                        >
                          Back
                        </button> -->
                <button style="background-color:rgb(73, 192, 73)" class="btn" @click.prevent="Edit()">
                  Update
                </button>
              </div>
            </form>
          </div>
        </slot>
      </Modal>
    </div>
</template>

<script>
  import { AllUser, UserStatusChange } from "../../utils/data";
  import { useUserStore } from "~~/stores/user";

  const isOpen = ref(false);
  export default {
    middleware: 'auth',
    name: "Users",
    data() {
      return {
        isOpen,
        showaddpage: false,
        modalview: true,
        userViewShow: false,
        userViewHide: true,
        userEditShow: false,
        userEditHide: true,
        headers: [
          { text: "NAME", value: "first_name" },
          { text: "ROLE TYPE", value: "role_type" },
          { text: "STATUS", value: "status" },
          { text: "ROLE", value: "role_id" },
          { text: "ACTION", value: "id" },
        ],
        editData: {
          id: "",
          first_name: "",
          last_name: "",
          email: "",
          role_id: "",
          role_name: "",
        },
        items: [],
        item: {},
        active: "Active",
        inactive: "Inactive",
        email: "",
        password: "",
        first_name: "",
        last_name: "",
        role_id: "",
        role_type: "",
        roleList: [],
      };
    },
    mounted() {
      let token = localStorage.getItem("token");
      const expiry = JSON.parse(atob(token.split(".")[1])).exp;
      let check = Math.floor(new Date().getTime() / 1000) >= expiry
      if (!token || check === true) {
        navigateTo("/admin/login");
        localStorage.clear()
      } else {
        this.fetchUsers();
        this.roleData();
      }

    },
    methods: {
      addPage() {
        this.showaddpage = true;
      },
      async viewUser(id) {
        this.userViewShow = true;
        let token = localStorage.getItem("token");
        let data = await SingleUser(id, token);
        if (data.statusCode === 200) {
          this.item = data.data;
        }
      },
      async roleData() {
        let token = localStorage.getItem("token");
        let data = await Roles(token);
        if (data.statusCode === 200) {
          this.roleList = data.data;
        }
      },
      async fetchUsers() {
        let token = localStorage.getItem("token");
        await AllUser(token).then((res) => {
          if (res.statusCode === 200) {
            this.items = res.data;
          } else {
            console.log("Error");
          }
        });
      },
      async UserStatus(id, status) {
        const { $toast } = useNuxtApp();
        let token = localStorage.getItem("token");
        let data = await UserStatusChange(id, token, status);
        if (data.statusCode === 200) {
          this.fetchUsers();
          $toast.success(data.message, { position: "top-right" });

        } else {
          $toast.error(data.message, { position: "top-right" });
        }
      },
      async Register() {
        const userStore = useUserStore();
        try {
          await userStore.register(
            this.first_name,
            this.last_name,
            this.email,
            this.password,
            this.role_id,
            this.role_type
          );
        } catch (error) {
          console.log("Error");
        }
      },
      async editPage(id) {
        this.userEditShow = true;
        let token = localStorage.getItem("token");
        let data = await SingleUser(id, token);
        if (data.statusCode === 200) {
          this.item = data.data;
          this.editData = {
            id: data.data.user.id,
            first_name: data.data.user.first_name,
            last_name: data.data.user.last_name,
            email: data.data.user.email,
            role_id: data.data.user.role_id,
            role_type: data.data.user.role_type,
          };
          console.log(this.editData);
        }
      },
      closeEditPage() {
        this.userEditShow = true;
      },
      async Edit() {
        const { $toast } = useNuxtApp();
        try {
          let token = localStorage.getItem("token");
          await UpdateUser(token, this.editData).then((res) => {
            if (res.statusCode === 200) {
              this.userEditShow = false
              $toast.success(res.message, { position: "top-right" });

            } else {
              $toast.error(res.message, { position: "top-right" });
            }
          });
        } catch (error) {
          console.log("Error");
        }
      },
    },
  };
</script>
<style scoped>
  .icon-size {
    font-size: 20px;
  }

  label {
    font-weight: bold;
  }
</style>