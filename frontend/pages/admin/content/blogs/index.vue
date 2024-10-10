<template>
    <div class="col-11 mx-auto py-4">
      <div class="row w-100 d-flex justify-content-between">
        <p class="fs-1 fw-bold w-auto">Blogs</p>
        <div class="widget-group w-auto d-flex">
          <button class="btn btn-success btn-sm my-auto" @click="addModal()">
            Add New Blog
          </button>
        </div>
      </div>
      <EasyDataTable :headers="headers" :items="items">
        <template #item-image="item">
          <media-player class="mplayer" v-if="item.image.includes('.mp4')" title="Sprite Fight"
            :src="generateURL(item.image)">
            <media-provider></media-provider>
            <!-- <media-video-layout
                  :thumbnails="generateURL(item?.featured_image)"
                ></media-video-layout> -->
          </media-player>
          <img v-else width="50" height="50" style="margin: 5px" :src="generateURL(item.image)" />
        </template>
        <template #item-id="item">
          <button class="btn btn-sm btn-success" @click="editModal(item.id)">
            EDIT
          </button>
        </template>
      </EasyDataTable>
    </div>
</template>

<script>
  import { AllBlogs } from "../../../utils/data.js";
  import "vidstack/player/styles/default/theme.css";
  import "vidstack/player/styles/default/layouts/video.css";
  import "vidstack/player";
  import "vidstack/player/layouts";
  import "vidstack/player/ui";
  export default {
    middleware: "auth",
    name: "Blogs",

    data() {
      return {
        headers: [
          { text: "THUMBNAIL IMAGE", value: "image" },
          { text: "Title", value: "title" },
          { text: "STATUS", value: "status" },
          { text: "DATE", value: "date" },
          { text: "ACTION", value: "id" },
        ],
        items: [],

      };
    },
    mounted() {
      let token = localStorage.getItem("token");
      if (!token) {
        navigateTo("/admin/login");
      } else {
        this.fetchBlogs();
      }
    },
    methods: {
      async fetchBlogs() {
        let token = localStorage.getItem("token");
        await AllBlogs(token).then((res) => {
          this.items = res.data;
        });
      },

      addModal() {
        navigateTo("/admin/content/blogs/add");
      },

      editModal(id) {
        navigateTo(`/admin/content/blogs/update/${id}`);
        setTimeout(() => {
          window.location.reload()
        }, 1000);
      },

      generateURL(image) {
        return `http://localhost:8080/${image}`;
      },
    },
  };
</script>
<style>
  .add_button {
    display: flex;
  }

  .mplayer {
    width: 50px;
    height: 50px;
  }
</style>