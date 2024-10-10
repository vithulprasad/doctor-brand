<template>
    <div class="col-11 mx-auto py-4">
      <div class="row w-100 d-flex justify-content-between">
        <p class="fs-1 fw-bold w-auto">Categories</p>
        <div class="widget-group w-auto d-flex">
          <button class="btn btn-success btn-sm my-auto" @click="addPage()">
            Create a Category
          </button>
        </div>
      </div>

      <EasyDataTable :headers="headers" :items="items">

        <template #item-id="item">

          <Icon name="uil:edit" class="icon-size ms-2" color="blue" @click="editPage(item.id)"
            style="cursor: pointer;" />

        </template>
      </EasyDataTable>

      <Modal :show='showaddpage' :showClose='modalview' fullscreen="fullscreen">
        <template #header></template>
        <slot>
          <div class="col-md-6 py-5 mx-auto">
            <h1 class="mb-3">Create a Category</h1>
            <form name="user_page" style="border: 0.2px solid black;padding: 40px;" id="user_page" method="post">
              <div class="mb-3">
                <label class="form-label">Category Name</label>
                <input class="form-control me-2" type="text" aria-label="Category Name" v-model="category_name"
                  autofocus />
              </div>
              <div class="mb-1">
                <button type="button" style="background-color:rgb(73, 192, 73)" class="btn"
                  @click.prevent="CreateCategory()">
                  Create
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
            <h1 class="mb-3">Update Category</h1>
            <form name="useredit_page" style="border: 0.2px solid black;padding: 40px;" id="useredit_page"
              method="post">
              <div class="mb-3">
                <label class="form-label">Category Name</label>
                <input class="form-control me-2" type="text" v-model="editData.category_name" />
              </div>

              <div class="mb-1">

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
  import { AllCategories, CreateCategories, SingleCategory, UpdateCategory } from "../../../utils/data";

  const isOpen = ref(false);
  export default {
    middleware: 'auth',
    name: "Users",
    data() {
      return {
        isOpen,
        showaddpage: false,
        modalview: true,
        userEditShow: false,
        userEditHide: true,
        headers: [
          { text: "NAME", align: 'center', value: "category_name" },
          { text: "ACTION", align: 'center', value: "id" },
        ],
        editData: {
          id: "",
          category_name: "",
        },
        category_name: "",
        items: [],
        item: {},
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
        this.categoryData();
      }

    },
    methods: {
      addPage() {
        this.showaddpage = true;
      },

      async categoryData() {
        let token = localStorage.getItem("token");
        let data = await AllCategories(token);
        if (data.statusCode === 200) {
          this.items = data.data;
        }
      },

      async CreateCategory() {
        try {
          const { $toast } = useNuxtApp();
          let token = localStorage.getItem("token")
          let payload = {
            category_name: this.category_name
          }
          let res = await CreateCategories(token, payload)
          if (res.statusCode === 200) {
            $toast.success(res.message, { position: "top-right" });
            this.categoryData()
            this.showaddpage = false;
          }
        } catch (error) {
          $toast.error(res.message, { position: "top-right" });
        }
      },
      async editPage(id) {
        this.userEditShow = true;
        let token = localStorage.getItem("token");
        let data = await SingleCategory(token, id);
        if (data.statusCode === 200) {
          this.item = data.data;
          this.editData = {
            id: data.data.id,
            category_name: data.data.category_name,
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
          await UpdateCategory(token, this.editData).then((res) => {
            if (res.statusCode === 200) {
              this.userEditShow = false
              this.categoryData()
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