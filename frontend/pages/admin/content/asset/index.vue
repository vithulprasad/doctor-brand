<template>
    <div class="col-11 mx-auto py-4">
      <div class="row w-100 d-flex justify-content-between">
        <p class="fs-1 fw-bold w-auto">Media Library</p>
        <div class="widget-group w-auto d-flex">
          <button class="btn btn-success btn-sm my-auto" @click="addModal()">
            Add New Media File
          </button>
        </div>
      </div>
      <EasyDataTable :headers="headers" :items="items">
        <template #item-file="item">
          <media-player class="mplayer" v-if="item?.file?.includes('.mp4')" :title="item.filename"
            :src="generateURL(item.file)">
            <media-provider></media-provider>
            <!-- <media-video-layout
                          :thumbnails="generateURL(item.file)"
                        ></media-video-layout> -->
          </media-player>
          <img v-else width="50" height="50" style="margin: 5px;" :src="generateURL(item.file)" />
        </template>
        <template #item-id="item">
          <button class="btn btn-sm btn-success" @click="editModal(item.id)">EDIT</button>
        </template>
      </EasyDataTable>
      <Modal :show="showaddpage" :showClose="modalview" fullscreen="fullscreen">
        <template #header></template>
        <slot>
          <DropFile />
        </slot>
      </Modal>
    </div>
</template>

<script>
  import { AllAssets } from "../../../../utils/data.js";
  import DropFile from "../../dropFile/dropFile.vue";
  import "vidstack/player/styles/default/theme.css";
  import "vidstack/player/styles/default/layouts/video.css";
  import "vidstack/player";
  import "vidstack/player/layouts";
  import "vidstack/player/ui";
  export default {
    middleware: "auth",
    name: "Media",
    components: {
      DropFile,
    },
    data() {
      return {
        image: null,
        showaddpage: false,
        modalview: true,
        headers: [
          { text: "THUMBNAIL IMAGE", value: "file" },
          { text: "FILE NAME", value: "filename" },
          { text: "AUTHOR", value: "author" },
          { text: "CREATED AT", value: "created_at" },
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
        this.fetchAssets();
      }
    },
    methods: {
      async fetchAssets() {
        let token = localStorage.getItem("token");
        await AllAssets(token).then((res) => {
          this.items = res.data;
        });
      },
      addModal() {
        this.showaddpage = true;
        // navigateTo('/asset/create_asset')
      },
      editModal(id) {
        navigateTo(`/admin/content/asset/update/${id}`)
      },
      assetList() {
        this.showaddpage = false;
        // navigateTo("/asset");
      },
      onPickFile() {
        this.$refs.fileInput.click();
      },
      onFilePicked(event) {
        const files = event.target.files;
        let filename = files[0].name;
        const fileReader = new FileReader();
        fileReader.addEventListener("load", () => {
          this.imageUrl = fileReader.result;
        });
        fileReader.readAsDataURL(files[0]);
        this.image = files[0];
      },
      generateURL(image) {
        return `http://localhost:8080/${image}`
      }
    },
  };
</script>
<style scoped>
  .mplayer {
    width: 50px;
    height: 50px;
  }
</style>