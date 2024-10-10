<template>
    <div class="col-11 mx-auto py-4">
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
          <Icon name="mdi:eye" style="cursor: pointer" class="icon-size" color="green" @click="viewUser(item.id)" />
          <Icon name="uil:edit" style="cursor: pointer" class="icon-size ms-2" color="blue"
            @click="editPage(item.id)" />

          <Icon v-if="item.status === active ? true : ''" name="ic:round-airplanemode-inactive" style="cursor: pointer"
            class="icon-size ms-2" color="red" @click="UserStatus(item.id, inactive)" />
          <Icon v-else name="ic:twotone-airplanemode-active" style="cursor: pointer" class="icon-size ms-2"
            color="orange" @click="UserStatus(item.id, active)" />
        </template>
      </EasyDataTable>
      <Modal :show="showaddpage" :showClose="modalview" fullscreen="fullscreen">
        <template #header></template>
        <slot>
          <div class="col-md-6 py-5 mx-auto">
            <h1 class="mb-3">Create a role</h1>
            <form name="role_page" style="border: 0.2px solid black; padding: 40px" id="role_page" method="post">
              <div class="mb-3">
                <label class="form-label">Role name</label>
                <input class="form-control me-2" type="text" aria-label="First Name" v-model="roleName" autofocus />
              </div>
              <h6>Module</h6>
              <div class="mb-3" style="border: 0.2px solid black">
                <EasyDataTable :headers="moduleDataList" :items="moduleList">
                  <template #item-id="item">
                    <!-- <input type="checkbox" value="value 1" :id="item.id"/>
                  <input type="checkbox" value="value 2" :id="item.id" /> -->

                    <input class="form-check-input" type="checkbox" name="Read" :id="item.id" @input="
                      (event) =>
                        (text = isChecked(
                          event.target.checked,
                          item.id,
                          event.target.name
                        ))
                    " />
                    <label class="ms-2" for="Read">Read</label>
                    <input class="form-check-input ms-4" type="checkbox" name="Write" :id="item.id" @input="
                      (event) =>
                        (text = isChecked1(
                          event.target.checked,
                          item.id,
                          event.target.name
                        ))
                    " />
                    <label class="ms-2" for="Write">Write</label>
                  </template>
                </EasyDataTable>
              </div>

              <div class="mb-1">
                <button type="button" style="background-color: rgb(73, 192, 73)" class="btn" @click.prevent="NewRole()">
                  Create
                </button>
              </div>
            </form>
          </div>
        </slot>
      </Modal>
      <Modal :show="userViewShow" :showClose="userViewHide" fullscreen="fullscreen">
        <template #header></template>
        <slot>
          <div class="col-md-6 py-5 mx-auto">
            <h1 class="mb-3">Role details</h1>
            <form name="userview_page" style="border: 0.2px solid black; padding: 40px" id="userview_page"
              method="post">
              <div class="row mb-3" style="text-transform: capitalize">
                <p><b>Role Name :</b> {{ item?.role_name }}</p>
              </div>
              <div class="row mb-3">
                <p><b>Permissions :</b></p>
              </div>

              <div class="row mb-3">
                <EasyDataTable :headers="getModuleList" :items="item_permissions_module">
                  <!-- <template #item-id="item">
             
                </template> -->
                </EasyDataTable>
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
      <Modal :show="userEditShow" :showClose="userEditHide" fullscreen="fullscreen">
        <template #header></template>
        <slot>
          <div class="col-md-6 py-5 mx-auto">
            <h1 class="mb-3">Update a role</h1>
            <form name="roleupdate_page" style="border: 0.2px solid black; padding: 40px" id="roleupdate_page"
              method="post">
              <div class="mb-3">
                <label class="form-label">Role name</label>
                <input class="form-control me-2" type="text" aria-label="Role Name" v-model="item.role_name" disabled />
              </div>
              <h6>Module</h6>
              <div class="mb-3" style="border: 0.2px solid black">
                <EasyDataTable :headers="moduleDataList" :items="item_permissions_module_all">
                  <template #item-id="item">
                    <input class="form-check-input" type="checkbox" name="Read" :id="item.id"
                      :checked="checkReadChecked(item.id)" @input="
                      (event) =>
                        (text = editOnChage(
                          event.target.checked,
                          item.id,
                          event.target.name
                        ))
                    " />
                    <label class="ms-2" for="Read">Read</label>
                    <input class="form-check-input ms-4" type="checkbox" name="Write" :id="item.id"
                      :checked="checkWriteChecked(item.id)" @input="
                      (event) =>
                        (text = editOnChage1(
                          event.target.checked,
                          item.id,
                          event.target.name
                        ))
                    " />
                    <label class="ms-2" for="Write">Write</label>
                  </template>
                </EasyDataTable>
              </div>

              <div class="mb-1">
                <button type="button" style="background-color: rgb(73, 192, 73)" class="btn" @click.prevent="Edit()">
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

  import {
    AllModules,
    AllRoles,
    CreateRole,
    RoleStatusChange,
    SinglePermissionWithRoleId,
    SingleRoles,
    CreatePermission,
  } from "../../../utils/data";

  export default {
    middleware: 'auth',
    name: "Roles",
    data() {
      return {
        showaddpage: false,
        modalview: true,
        userViewShow: false,
        userViewHide: true,
        userEditShow: false,
        userEditHide: true,
        roleList: [],
        roleName: "",
        moduleList: [],
        moduleArray: [],
        writeArray: [],
        writeArrayFalse: [],
        readArray: [],
        readArrayFalse: [],
        roleDataList: [
          { text: "NAME", value: "role_name" },
          { text: "STATUS", value: "status" },
          { text: "ACTION", value: "id" },
        ],
        getModuleList: [
          { text: "MODULE NAME", value: "module_name" },
          { text: "READ PERMISSION", value: "read_permission" },
          { text: "WRITE PERMISSION", value: "write_permission" },
        ],
        moduleDataList: [
          { text: "MODULE NAME", value: "module_name" },
          { text: "ACTION", value: "id" },
        ],

        items: [],
        item: {},
        item_permissions: [],
        item_permissions_module: [],
        item_permissions_module_all: [],
        active: "Active",
        inactive: "Inactive",
        email: "",
        password: "",
        first_name: "",
        last_name: "",
        role_id: "",
        role_type: "",
        Write: false,
        Read: false,
        dataResponse: [],
        permissionId: "",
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
        this.roleData();
        this.moduleData();
        setTimeout(function () {
          localStorage.clear();
          navigateTo("/admin/login");
        }, 1000 * 60 * 60 * 24);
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
      async moduleData() {
        let token = localStorage.getItem("token");
        let data = await AllModules(token);
        if (data.statusCode === 200) {
          this.moduleList = data.data;
        }
      },
      isChecked(value, id, name) {
        if (value === true) {
          var keys = [];
          keys.push(id);
          var values = [];
          values.push(name);
          var obj = {};
          for (var i = 0; i < keys.length; i++) {
            obj[keys[i]] = values[i];
          }
          for (var key of Object.keys(obj)) {
            this.readArray.push(key);
          }
          console.log(this.readArray);
          return this.readArray;
        }
      },
      isChecked1(value, id, name) {
        if (value === true) {
          var keys = [];
          keys.push(id);
          var values = [];
          values.push(name);
          var obj = {};
          for (var i = 0; i < keys.length; i++) {
            obj[keys[i]] = values[i];
          }
          for (var key of Object.keys(obj)) {
            // let keyObj = key + ":" + obj[key];
            this.writeArray.push(key);
          }
          console.log(this.writeArray);
          return this.writeArray;
        }
      },
      editOnChage(value, id, name) {
        if (value === true) {
          var keys = [];
          keys.push(id);
          var values = [];
          values.push(name);
          var obj = {};
          for (var i = 0; i < keys.length; i++) {
            obj[keys[i]] = values[i];
          }
          for (var key of Object.keys(obj)) {
            // let keyObj = key + ":" + obj[key];
            this.readArray.push(key);
          }

          return this.readArray;
        } else {
          var keys = [];
          keys.push(id);
          var values = [];
          values.push(name);
          var obj = {};
          for (var i = 0; i < keys.length; i++) {
            obj[keys[i]] = values[i];
          }
          for (var key of Object.keys(obj)) {
            // let keyObj = key + ":" + obj[key];
            this.readArrayFalse.push(key);
          }
          return this.readArrayFalse;
        }
      },
      editOnChage1(value, id, name) {
        if (value === true) {
          var keys = [];
          keys.push(id);
          var values = [];
          values.push(name);
          var obj = {};
          for (var i = 0; i < keys.length; i++) {
            obj[keys[i]] = values[i];
          }
          for (var key of Object.keys(obj)) {
            // let keyObj = key + ":" + obj[key];
            this.writeArray.push(key);
          }
          return this.writeArray;
        } else {
          var keys = [];
          keys.push(id);
          var values = [];
          values.push(name);
          var obj = {};
          for (var i = 0; i < keys.length; i++) {
            obj[keys[i]] = values[i];
          }
          for (var key of Object.keys(obj)) {
            // let keyObj = key + ":" + obj[key];
            this.writeArrayFalse.push(key);
          }
          return this.writeArrayFalse;
        }
      },
      async NewRole() {
        const { $toast } = useNuxtApp();
        try {
          let token = localStorage.getItem("token");
          let payload = {
            role_name: this.roleName,
          };

          await CreateRole(token, payload).then((res) => {
            if (res.statusCode === 200) {
              let roleid = res.data.id;
              let write_all_array = [];
              let arr1 = Object.values(this.writeArray);
              let arr2 = Object.values(this.readArray);
              let same = arr1.filter((x) => arr2.includes(x));
              let write_difference = arr1.filter((x) => !arr2.includes(x));
              let read_difference = arr2.filter((x) => !arr1.includes(x));

              let check_write = same.map((e) => {
                let obj_write = {
                  role_id: roleid,
                  module_id: e,
                  read_permission: true,
                  write_permission: true,
                };
                write_all_array.push(obj_write);
              });
              let check_write1 = read_difference.map((e) => {
                let obj_write = {
                  role_id: roleid,
                  module_id: e,
                  read_permission: true,
                  write_permission: false,
                };
                write_all_array.push(obj_write);
              });
              let check_read = write_difference.map((e) => {
                let obj_write = {
                  role_id: roleid,
                  module_id: e,
                  read_permission: true,
                  write_permission: true,
                };
                write_all_array.push(obj_write);
              });

              console.log(write_all_array);
              let moduledata = write_all_array.map(async (e) => {
                let new_module = await CreatePermission(token, e);
                if (new_module.statusCode === 200) {
                  this.userViewShow = true;
                  $toast.success(new_module.message, { position: "top-right" });
                } else {
                  $toast.error(new_module.message, { position: "top-right" });
                }
              });
            }
          });
        } catch (error) {
          console.log("Error");
        }
      },
      async NewModule(id) {
        const { $toast } = useNuxtApp();
        try {
          let token = localStorage.getItem("token");
          let payload = {
            role_id: id,
            module_id: this.roleId,
            read_permission: this.roleId,
            write_permission: this.roleId,
          };
          await CreatePermission(token, payload).then((res) => {
            if (res.statusCode === 200) {
              this.showaddpage = false;
              this.roleData();
              $toast.success(res.message, { position: "top-right" });
            } else {
              $toast.error(res.message, { position: "top-right" });
            }
          });
        } catch (error) {
          console.log("Error");
        }
      },

      async viewUser(id) {
        this.userViewShow = true;
        let token = localStorage.getItem("token");
        let data = await SingleRoles(id, token);
        if (data.statusCode === 200) {
          this.item = data.data;
          let data1 = await SinglePermissionWithRoleId(data.data.id, token);
          if (data1.statusCode === 200) {
            this.item_permissions = data1.data;
            this.item_permissions.map(async (e) => {
              let mname = await SingleModule(e.module_id, token);
              if (mname.statusCode === 200) {
                this.item_permissions_module.push({
                  id: e.id,
                  module_id: e.module_id,
                  module_name: mname.data.module_name,
                  role_id: e.role_id,
                  read_permission: e.read_permission,
                  write_permission: e.write_permission,
                });
              }
            });
          }
        }
      },
      async UserStatus(id, status) {
        const { $toast } = useNuxtApp();
        let token = localStorage.getItem("token");
        let data = await RoleStatusChange(id, token, status);
        if (data.statusCode === 200) {
          this.roleData();
          $toast.success(res.message, { position: "top-right" });
        } else {
          $toast.error(res.message, { position: "top-right" });
        }
      },

      checkReadChecked(id) {
        for (var dt in this.dataResponse) {
          if (this.dataResponse[dt].module_id == id) {
            if (this.dataResponse[dt].read_permission == true) {
              return true;
            }
          }
        }
        return false;
      },
      checkWriteChecked(id) {
        for (var dt in this.dataResponse) {
          if (this.dataResponse[dt].module_id == id) {
            if (this.dataResponse[dt].write_permission == true) {
              return true;
            }
          }
        }
        return false;
      },
      async editPage(id) {
        this.userEditShow = true;
        let token = localStorage.getItem("token");
        let data = await SingleRoles(id, token);
        if (data.statusCode === 200) {
          this.item = data.data;
          let data1 = await SinglePermissionWithRoleId(data.data.id, token);
          if (data1.statusCode === 200) {
            this.item_permissions_module_all = data1.modules;
            this.dataResponse = data1.data;
          }
        }
      },
      closeEditPage() {
        this.userEditShow = true;
      },
      async Edit() {
        const { $toast } = useNuxtApp();
        try {
          let token = localStorage.getItem("token");
          let roleid = this.item.id;
          let write_all_array = [];
          let arr1 = Object.values(this.writeArray);
          let arrW1 = Object.values(this.writeArrayFalse);
          let arr2 = Object.values(this.readArray);
          let arrR2 = Object.values(this.readArrayFalse);
          let same = arr1.filter((x) => arr2.includes(x));
          let write_difference = arr1.filter((x) => !arr2.includes(x));
          let read_difference = arr2.filter((x) => !arr1.includes(x));

          let check_write = same.map((e) => {
            let tt = this.dataResponse.filter((s) => {
              return e == s.module_id;
            });
            console.log(tt[0]?.id);
            if (tt[0]?.id) {
              let obj_write = {
                id: tt[0]?.id,
                role_id: roleid,
                module_id: e,
                read_permission: true,
                write_permission: true,
              };
              write_all_array.push(obj_write);
            } else {
              let obj_write = {
                role_id: roleid,
                module_id: e,
                read_permission: true,
                write_permission: true,
              };
              write_all_array.push(obj_write);
            }
          });
          let check_write1 = read_difference.map((e) => {
            let tt = this.dataResponse.filter((s) => {
              return e == s.module_id;
            });
            console.log(tt[0]?.id);
            if (tt[0]?.id) {
              let obj_write = {
                id: tt[0]?.id,
                role_id: roleid,
                module_id: e,
                read_permission: true,
                write_permission: false,
              };
              write_all_array.push(obj_write);
            } else {
              let obj_write = {
                role_id: roleid,
                module_id: e,
                read_permission: true,
                write_permission: false,
              };
              write_all_array.push(obj_write);
            }
          });
          let check_read = write_difference.map((e) => {
            let tt = this.dataResponse.filter((s) => {
              return e == s.module_id;
            });
            console.log(tt[0]?.id);
            if (tt[0]?.id) {
              let obj_write = {
                id: tt[0]?.id,
                role_id: roleid,
                module_id: e,
                read_permission: true,
                write_permission: true,
              };
              write_all_array.push(obj_write);

            } else {
              let obj_write = {
                role_id: roleid,
                module_id: e,
                read_permission: true,
                write_permission: true,
              };
              write_all_array.push(obj_write);
            }
          });

          let checkTrueOrFalseWrite = this.dataResponse.map((e) => {
            let TF = arrW1.map((s) => {
              if (s == e.module_id) {
                console.log(e)
                if (e.read_permission === true && e.write_permission === true) {
                  console.log("testt")
                  let obj_write = {
                    id: e.id,
                    role_id: roleid,
                    module_id: s,
                    write_permission: false,
                  };
                  write_all_array.push(obj_write);
                }
                else if (e.write_permission === true) {
                  console.log("testteee")
                  let obj_write = {
                    id: e.id,
                    role_id: roleid,
                    module_id: s,
                    write_permission: false,
                  };
                  write_all_array.push(obj_write);
                }
              }
              else {
                let obj_write = {
                  role_id: roleid,
                  module_id: s,
                  write_permission: false,
                };
                write_all_array.push(obj_write);
              }
            });
            let TFR = arrR2.map((sf) => {
              if (sf == e.module_id) {
                if (e.read_permission === true && e.write_permission === false) {
                  let obj_write = {
                    id: e.id,
                    role_id: roleid,
                    module_id: sf,
                    read_permission: false,
                  };
                  write_all_array.push(obj_write);
                } else if (
                  e.read_permission === true &&
                  e.write_permission === true
                ) {

                }
              }
            });
          });

          let checkTrueOrFalseWriteChange = write_all_array.map((e) => {
            let TF = arrW1.map((s) => {
              if (s == e.module_id) {
                let objIndex = write_all_array.findIndex(
                  (obj) => obj.module_id == s
                );
                write_all_array[objIndex].write_permission = false;
                if (e.write_permission === false) {
                  let objIndex = write_all_array.findIndex(
                    (obj) => obj.module_id == s
                  );
                  write_all_array[objIndex].read_permission = false;
                } else {
                }
              }
            });
            let TFR = arrR2.map((s) => {
              if (s == e.module_id) {
                if (e.write_permission === true) {
                  let objIndex = write_all_array.findIndex(
                    (obj) => obj.module_id == s
                  );
                  write_all_array[objIndex].read_permission = true;
                } else {
                  let objIndex = write_all_array.findIndex(
                    (obj) => obj.module_id == s
                  );
                  write_all_array[objIndex].read_permission = false;
                }
              }
            });
          });

          let remove = write_all_array.map((e) => {
            if (e.write_permission === false && e.read_permission === false) {
              let objIndex = write_all_array.findIndex(
                (obj) =>
                  obj.write_permission === false && obj.read_permission === false
              );
              write_all_array.splice(objIndex, 1);
            }
          });
          console.log(write_all_array);

          let data = write_all_array.filter(async (s) => {
            if (s.id) {
              await UpdatePermission(token, s).then((res) => {
                if (res.statusCode === 200) {
                  this.userEditShow = false;
                  this.roleData();
                  window.location.reload()
                  // $toast.success(res.message, { position: "top-right" });
                } else {
                  this.userEditShow = false;
                  this.roleData();
                  // $toast.error(res.message, { position: "top-right" });
                }
              });
            } else {
              await CreatePermission(token, s).then((res) => {
                if (res.statusCode === 200) {
                  this.userEditShow = false;
                  this.roleData();
                  window.location.reload()
                  // $toast.success(res.message, { position: "top-right" });
                } else {
                  this.userEditShow = false;
                  this.roleData();
                  // $toast.error(res.message, { position: "top-right" });
                }
              });
            }
          });
        } catch (error) {
          console.log("Error");
        }
      },
      async UserStatus(id, status) {
        const { $toast } = useNuxtApp();
        let token = localStorage.getItem("token");
        let data = await RoleStatusChange(id, token, status);
        if (data.statusCode === 200) {
          this.roleData();
          $toast.success(data.message, { position: "top-right" });
        } else {
          $toast.error(data.message, { position: "top-right" });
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