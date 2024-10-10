<template>
  <div class="col-10">
    <div class="col-11 ms-5 py-4">
      <div class="row w-100 d-flex justify-content-between">
        <p class="fs-1 fw-bold w-auto">Roles & Permissions</p>
        <div class="widget-group w-auto d-flex">
          <button class="btn btn-success btn-sm my-auto" @click="addPage()">
            Create a Role
          </button>
        </div>
      </div>
      <EasyDataTable :headers="roleDataList" :items="roleList">
        <template #item-id="item">
          <Icon
            name="mdi:eye"
            class="icon-size"
            color="green"
            @click="viewUser(item.id)"
          />
          <Icon
            name="uil:edit"
            class="icon-size ms-2"
            color="blue"
            @click="editPage(item.id)"
          />

          <Icon
            v-if="item.status === active ? true : ''"
            name="ic:round-airplanemode-inactive"
            class="icon-size ms-2"
            color="red"
            @click="UserStatus(item.id, inactive)"
          />
          <Icon
            v-else
            name="ic:twotone-airplanemode-active"
            class="icon-size ms-2"
            color="orange"
            @click="UserStatus(item.id, active)"
          />
        </template>
      </EasyDataTable>
      <Modal :show="showaddpage" :showClose="modalview" fullscreen="fullscreen">
        <slot>
          <div class="col-md-12 py-2 mx-auto">
            <div
              class="d-flex col-md-12"
              style="justify-content: center; align-items: center"
            >
              <form
                class="text-center"
                style="
                  margin-top: 250px;
                  border: 1px solid black;
                  padding: 50px;
                  border-radius: 10px;
                  background-color: rgba(0, 0, 0, 0.25);
                "
                name="role_page"
                id="role_page"
                method="post"
              >
                <div class="mb-3">
                  <input
                    class="form-control me-2"
                    type="text"
                    placeholder="Role Name"
                    aria-label="Role Name"
                    v-model="roleName"
                    autofocus
                  />
                </div>

                <div class="mb-1">
                  <button
                    class="btn btn-warning"
                    :show="showaddpage"
                    :showClose="modalview"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    class="btn btn-success ms-2"
                    @click.prevent="NewRole()"
                  >
                    Create
                  </button>
                </div>
              </form>
            </div>
          </div>
        </slot>
      </Modal>
      <Modal :show="userView" :showClose="userClose" fullscreen="fullscreen">
        <slot>
          <div class="col-md-12 py-2 mx-auto">
            <div
              class="d-flex col-md-12"
              style="justify-content: center; align-items: center"
            >
              <form
                class="text-center"
                style="
                  margin-top: 250px;
                  border: 1px solid black;
                  padding: 50px;
                  border-radius: 10px;
                  background-color: rgba(0, 0, 0, 0.25);
                "
                name="view1_page"
                id="view1_page"
                method="post"
              >
                <div class="row mb-3">Role Name : {{ item?.role_name }}</div>
                <div class="mb-1">
                  <button
                    class="btn btn-warning"
                    :show="userView"
                    :showClose="userClose"
                  >
                    Back
                  </button>
                </div>
              </form>
            </div>
          </div>
        </slot>
      </Modal>
      <Modal :show="editView" :showClose="editClose" fullscreen="fullscreen">
        <slot>
          <div class="col-md-12 py-2 mx-auto">
            <div
              class="d-flex col-md-12"
              style="justify-content: center; align-items: center"
            >
              <form
                class="text-center"
                style="
                  margin-top: 150px;
                  border: 1px solid black;
                  padding: 50px;
                  border-radius: 10px;
                  background-color: rgba(0, 0, 0, 0.25);
                "
                name="editrole_page"
                id="editrole_page"
                method="post"
              >
                <div class="mb-3">
                  <input
                    class="form-control me-2"
                    type="text"
                    placeholder="First Name"
                    aria-label="First Name"
                    v-model="editData.first_name"
                    autofocus
                  />
                </div>
                <div class="mb-3">
                  <input
                    class="form-control me-2"
                    type="text"
                    placeholder="Last Name"
                    aria-label="Last Name"
                    v-model="editData.last_name"
                  />
                </div>

                <div class="mb-3">
                  <input
                    class="form-control me-2"
                    type="email"
                    placeholder="Email"
                    aria-label="Email"
                    v-model="editData.email"
                  />
                </div>

                <div class="mb-3">
                  <select
                    class="dropdown form-control me-2"
                    placeholder="Role Id"
                    v-model="editData.role_id"
                  >
                    <option value="">- Select Role -</option>
                    <option
                      v-for="roles in roleList"
                      :key="roles.id"
                      :value="roles.id"
                    >
                      {{ roles.role_name }}
                    </option>
                  </select>
                </div>
                <div class="mb-3">
                  <select
                    class="dropdown form-control me-2"
                    v-model="editData.role_type"
                  >
                    <option value="">- Select Role Type -</option>
                    <option value="AUTHOR">AUTHOR</option>
                    <option value="EDITOR">EDITOR</option>
                  </select>
                </div>
                <div class="mb-1">
                  <button
                    class="btn btn-warning"
                    :show="editView"
                    :showClose="editClose"
                  >
                    Back
                  </button>
                  <button class="btn btn-success ms-2" @click.prevent="Edit()">
                    Update
                  </button>
                </div>
              </form>
            </div>
          </div>
        </slot>
      </Modal>
    </div>
  </div>
</template>

<script>
import {
  AllRoles,
  CreateRole,
  RoleStatusChange,
  SingleRoles,
} from "../utils/data";

export default {
  name: "Pages",
  data() {
    return {
      showaddpage: false,
      modalview: true,
      userView: false,
      userClose: true,
      editView: false,
      editClose: true,
      editData: {},
      roleList: [],
      item: {},
      roleName: "",
      roleDataList: [
        { text: "NAME", value: "role_name" },
        { text: "STATUS", value: "status" },
        { text: "ACTION", value: "id" },
      ],
      active: "Active",
      inactive: "Inactive",
    };
  },
  mounted() {
    let token = localStorage.getItem("token");
    if (this.$route.path === "/register") {
      navigateTo("/register");
    } else {
      if (!token) {
        navigateTo("/admin/login");
      } else {
        this.roleData();
      }
    }
  },
  methods: {
    addPage() {
      this.showaddpage = true;
    },

    async roleData() {
      let token = localStorage.getItem("token");
      let data = await AllRoles(token);
      if (data.statusCode === 200) {
        this.roleList = data.data;
      }
    },

    async NewRole() {
      try {
        let token = localStorage.getItem("token");
        let payload = {
          role_name: this.roleName,
        };
        await CreateRole(token, payload).then((res) => {
          if (res.statusCode === 200) {
            this.showaddpage = false;
            this.roleData();
            console.log(res.message);
          } else {
            console.log("Error");
          }
        });
      } catch (error) {
        console.log("Error");
      }
    },
    async viewUser(id) {
      this.userView = true;
      let token = localStorage.getItem("token");
      let data = await SingleRoles(id, token);
      if (data.statusCode === 200) {
        this.item = data.data;
        console.log(this.item);
      }
    },
    async Edit() {
      try {
        let token = localStorage.getItem("token");
        await UpdateUser(token, this.editData).then((res) => {
          if (res.statusCode === 200) {
            this.closeEditPage();
            console.log(res.message);
          } else {
            console.log("Error");
          }
        });
      } catch (error) {
        console.log("Error");
      }
    },
    async UserStatus(id, status) {
      let token = localStorage.getItem("token");
      let data = await RoleStatusChange(id, token, status);
      if (data.statusCode === 200) {
        this.roleData();
        console.log(data.message);
      }
    },
    async editPage(id) {
      this.editView = true;
      let token = localStorage.getItem("token");
      let data = await SingleRoles(id, token);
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
  },
};
</script>
<style scoped>
/* .side-bar {
  width: 250px;
  border: 3px solid black;
  height: 690px;
} */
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
.icon-size {
  font-size: 20px;
}
.container {
  /* background: #191919; */
  min-height: 100vh;
  font-family: Montserrat, sans-serif;
}

nav a {
  font-size: 40px;
  color: #fff;
  text-decoration: none;
  padding: 30px;
  text-align: center;
}

nav {
  position: fixed;
  left: 0;
  z-index: 50;
  display: flex;
  /* justify-content: space-around; */
  flex-direction: column;
  height: 100vh;
  background: rgb(80, 79, 79);
}

section {
  position: absolute;
  top: 0;
  height: 100vh;
  width: 0;
  opacity: 0;
  transition: all ease-in 0.5s;
  display: flex;
  justify-content: center;
  align-items: center;
}

section h1 {
  color: #fff;
  font-size: 50px;
  text-transform: uppercase;
  opacity: 0;
}

/* Styles applied on trigger */
section:target {
  opacity: 1;
  position: absolute;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 10;
}

section:target h1 {
  opacity: 0;
  animation: 2s fadeIn forwards 0.5s;
}

#first {
  background: rgb(244, 241, 241);
}
#second {
  background: rgb(246, 245, 245);
}

#third {
  background: pink;
}

#fourth {
  background: pink;
}

@keyframes fadeIn {
  100% {
    opacity: 1;
  }
}
</style>
