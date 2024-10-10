<template>
    <div class="col-11 mx-auto py-4">
      <div class="row w-100 d-flex justify-content-between">
        <div class="w-auto d-flex">
          <label class="form-label my-auto pe-2 text-nowrap fw-bold">Set Home Page:</label>
          <select class="form-control form-select" @change="changeHomePage()" v-model="homepage">
            <option value="0">-- Select home page --</option>
            <option v-for="page in items" :value="page.id">{{ page.name }}</option>
          </select>
        </div>
      </div>
      <div class="row w-100 d-flex justify-content-between">
        <p class="fs-1 fw-bold w-auto">Pages</p>
        <div class="widget-group w-auto d-flex">
          <button class="btn btn-success btn-sm my-auto" @click="addPage()">
            Create a page
          </button>
        </div>
      </div>
      <EasyDataTable :headers="headers" :items="items" :rows-per-page="10">
        <template #item-id="item">
          <button title="Edit Page Content" class="btn btn-sm btn-success" @click="editPage(item.id)">
            <font-awesome-icon icon="fa-solid fa-edit" class="" />
          </button>
          <button title="Edit Page Meta" class="btn btn-sm btn-success ms-2" @click="editPageMeta(item.id)">
            <font-awesome-icon icon="fa-solid fa-pencil" class="" />
          </button>
        </template>
      </EasyDataTable>
      <Modal :show="showaddpage" :showClose="modalview" fullscreen="fullscreen">
        <template #header>Create Page</template>
        <slot>
          <div class="col-md-8 pt-4 pb-5 mx-auto">
            <form name="add_page" id="add_page" method="post">
              <div class="mb-3">
                <input type="text" class="form-control fs-4" placeholder="Type Page Name" id="page_name"
                  v-model="page_name" />
              </div>
              <div class="mb-3">
                <input type="text" class="form-control fs-4" placeholder="Page Meta Title" id="meta_title"
                  v-model="meta_title" />
              </div>
              <div class="mb-3">
                <textarea class="form-control fs-4" placeholder="Page Meta Description" id="meta_description" rows="2"
                  v-model="meta_description"></textarea>
              </div>
              <div class="mb-3">
                <textarea class="form-control fs-4" placeholder="Page Meta Keywords" id="meta_keywords" rows="2"
                  v-model="meta_keywords"></textarea>
              </div>
              <div class="mb-3">
                <button type="button" class="btn btn-success" @click="goToWebBuilder()">
                  Continue
                </button>
              </div>
            </form>
          </div>
        </slot>
      </Modal>
      <Modal :show='modalEditShow' :showClose='modalEditHide' fullscreen="fullscreen">
        <template #header>Edit Page Meta Details</template>
        <slot>
          <div class="col-md-8 pt-4 pb-5 mx-auto">
            <form name="add_page" id="add_page" method="post">
                <input type="hidden" v-model="edit_form.id" name="id"/>
              <div class="mb-3">
                <input type="text" class="form-control fs-4" placeholder="Page Meta Title" id="meta_title"
                  v-model="edit_form.meta_title" />
              </div>
              <div class="mb-3">
                <textarea class="form-control fs-4" placeholder="Page Meta Description" id="meta_description" rows="2"
                  v-model="edit_form.meta_description"></textarea>
              </div>
              <div class="mb-3">
                <textarea class="form-control fs-4" placeholder="Page Meta Keywords" id="meta_keywords" rows="2"
                  v-model="edit_form.meta_keywords"></textarea>
              </div>
              <div class="mb-3">
                <button type="button" class="btn btn-success" @click="savePageMeta()">
                  Continue
                </button>
              </div>
            </form>
          </div>
        </slot>
      </Modal>
    </div>
</template>

<script>
  import { getAllPages, AddPage, EditPage } from "../utils/data.js";

  export default {
    middleware: 'auth',
    name: "Pages",
    data() {
      return {
        showaddpage: false,
        modalview: true,
        page_name: "",
        meta_title: "",
        meta_description: "",
        meta_keywords: "",
        modalEditShow: false,
        modalEditHide: true,
        edit_form : {
          id:'', meta_title:'', meta_description:'', meta_keywords:''
        },
        headers: [
          { text: "NAME", value: "name" },
          { text: "URL", value: "slug" },
          { text: "CREATED AT", value: "created_at" },
          { text: "ACTION", value: "id" },
        ],
        items: [],
        homepage: 0,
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
        this.fetchPages()
      }
    },
    methods: {
      addPage() {
        this.showaddpage = true;
      },
      editPageMeta(id){
        for (let each in this.items) {
          if (this.items[each].id == id) {
            this.edit_form.id = this.items[each].id;
            this.edit_form.meta_title = this.items[each].meta_title;
            this.edit_form.meta_description = this.items[each].meta_description;
            this.edit_form.meta_keywords = this.items[each].meta_keywords;
          }
        }
        this.modalEditShow = true;
      },
      savePageMeta(){
          let token = localStorage.getItem("token");
          const { $toast } = useNuxtApp();
          EditPage(token, this.edit_form).then((res) => {
            if (res.statusCode === 200) {
              $toast.success(res.message, { position: "top-right" });
              this.edit_form = { id:'', meta_title:'', meta_description:'', meta_keywords:'' };
              this.modalEditShow = false;
            } else {
              $toast.error(res.message, { position: "top-right" });
            }
          });
      },
      editPage(pageid) {
        navigateTo({
          path: "/admin/web_builder",
          query: {
            id: pageid,
          },
        });
      },
      async goToWebBuilder() {
        let token = localStorage.getItem("token");
        var data = {
          name: this.page_name,
          meta_title: this.meta_title,
          meta_description: this.meta_description,
          meta_keywords: this.meta_keywords
        }
        await AddPage(token, data).then((res) => {
          if (res.data.id !== undefined) {
            alert("Page added successfully.");
            this.editPage(res.data.id);
          }
        });
      },
      async fetchPages() {
        let token = localStorage.getItem("token")
        await getAllPages(token).then((res) => {
          if (res.statusCode === 200) {
            this.items = res.data;
            for (var each in this.items) {
              if (this.items[each].is_home == 1) {
                this.homepage = this.items[each].id;
              }
            }
          } else {
            this.items = []
          }
        });
      },
      changeHomePage: function () {
        if (confirm('Are you sure to set this page as home page?')) {
          var data = { is_home: 1, id: this.homepage };
          let token = localStorage.getItem("token");
          const { $toast } = useNuxtApp();
          EditPage(token, data).then((res) => {
            if (res.statusCode === 200) {
              $toast.success(res.message, { position: "top-right" });
            } else {
              $toast.error(res.message, { position: "top-right" });
            }

          });
        }
      }
    },
  };
</script>