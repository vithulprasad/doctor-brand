<template>
    <div class="col-11 mx-auto py-4">
      <div class="row w-100 d-flex justify-content-between">
        <p class="fs-1 fw-bold w-auto">Update Media</p>
        <div class="widget-group w-auto d-flex">
          <button class="btn btn-success btn-sm my-auto" @click="back()">
            Back
          </button>
        </div>
      </div>
      <div>
        <div class="row d-flex">
          <div class="col-sm-12 col-md-12 col-lg-6 text-center">
            <media-player style="margin-top: 55px" class="mplayer" v-if="item?.file?.includes('.mp4')"
              :title="item.filename" :src="generateURL(item.file)">
              <media-provider></media-provider>
              <media-video-layout :thumbnails="generateURL(item.file)"></media-video-layout>
            </media-player>
            <img v-else width="550" height="450" style="margin-top: 55px" :src="generateURL(item.file)" />

          </div>
          <div class="col-sm-12 col-md-12 col-lg-6 mt-3">
            <h4 class="mb-3 text-center">Update Media</h4>
            <form name="user_page" style="border: 0.2px solid black; padding: 40px" id="user_page" method="post">
              <div class="row mb-3">
                <div class="col-2">
                  <label class="form-label">File Name: </label>
                </div>
                <div class="col-10">
                  <input class="form-control" type="text" aria-label="First Name" v-model="item.filename" disabled />
                </div>
              </div>
              <div class="row mb-3">
                <div class="col-2">
                  <label class="form-label">File: </label>
                </div>
                <div class="col-10">
                  <input class="form-control" type="file" @change="onChange()" ref="fileInput" />
                  <p class="mt-2" style="font-size: 10px;">{{ `http://localhost:8080/${item.file}` }}</p>
                </div>
              </div>
              <div class="row mb-3">
                <div class="col-2">
                  <label class="form-label">Alt Text:</label>
                </div>
                <div class="col-10">
                  <input class="form-control me-2" type="text" aria-label="Alt Name" v-model="item.altname" />
                </div>
              </div>
              <div class="mb-1">
                <button type="button" style="background-color: rgb(73, 192, 73)" class="btn"
                  @click.prevent="Upload(item.id)">
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
</template>
<script>
  import { SingleAsset } from "../../../../../utils/data.js";
  import axios from "axios";
  export default {
    middleware: "auth",
    name: "UpdateMedia",

    data() {
      return {
        item: {},
        files: [],
      };
    },
    mounted() {
      let token = localStorage.getItem("token");
      if (!token) {
        navigateTo("/admin/login");
      } else {
        const route = useRoute();
        this.fetchAsset(route.params.id);
      }
    },
    methods: {
      async fetchAsset(id) {
        let token = localStorage.getItem("token");
        await SingleAsset(token, id).then((res) => {
          this.item = res.data;
        });
      },
      generateURL(image) {
        return `http://localhost:8080/${image}`;
      },
      onChange() {
        const self = this;
        let incomingFiles = Array.from(this.$refs.fileInput.files);
        const fileExist = self.files.some((r) =>
          incomingFiles.some(
            (file) => file.name === r.name && file.size === r.size
          )
        );
        if (fileExist) {
          self.showMessage = true;
          alert("New upload contains files that already exist");
        } else {
          self.files.push(...incomingFiles);
        }
      },
      back() {
        navigateTo('/admin/content/asset')
      },
      async Upload(id) {
        const files = this.files;
        if (files.length) {
          files.map(async (file) => {
            let formData = new FormData();
            formData.append("file", file);
            formData.append("id", id);
            formData.append("filename", this.item.filename);
            formData.append("altname", this.item.altname);
            let token = localStorage.getItem("token");
            const { $toast } = useNuxtApp();
            await axios({
              method: "POST",
              url: "http://localhost:8080/api/editFile",
              data: formData,
              headers: {
                "Content-Type": "multipart/form-data",
                Accept: "application/json",
                Authorization: token,
              },
            })
              .then((res) => {
                if (res.data.statusCode === 200) {
                  $toast.success(res.data.message, { position: "top-right" });
                  navigateTo('/admin/content/asset')
                } else {
                  $toast.error(res.data.message, { position: "top-right" });
                }
              })
              .catch((error) => {
                console.log(error);
              });

          });
        } else {
          let formData = new FormData();
          formData.append("id", id);
          formData.append("file", this.item.file);
          formData.append("filename", this.item.filename);
          formData.append("altname", this.item.altname);
          let token = localStorage.getItem("token");
          const { $toast } = useNuxtApp();
          await axios({
            method: "POST",
            url: "http://localhost:8080/api/editFile",
            data: formData,
            headers: {
              "Content-Type": "multipart/form-data",
              Accept: "application/json",
              Authorization: token,
            },
          })
            .then((res) => {
              console.log(res)
              if (res.data.statusCode === 200) {
                navigateTo('/admin/content/asset')
                $toast.success(res.data.message, { position: "top-right" });

              } else {
                $toast.error(res.data.message, { position: "top-right" });
              }
            })
            .catch((error) => {
              console.log(error);
            });

        }

      },
    },
  };
</script>
<style scoped></style>