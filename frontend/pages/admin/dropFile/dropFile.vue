<template>
    <div class="col-11 mx-auto py-4">
      <div class="row w-100 d-flex justify-content-between">
        <p class="fs-1 fw-bold w-auto">Upload New Media</p>
        <div class="widget-group w-auto d-flex" style="color: gray; cursor: pointer" @click="assetList()"></div>
      </div>
      <div style="height: 350px">
        <div class="row d-flex">
          <div class="dropzone-container" @dragover="dragover" @dragleave="dragleave" @drop="drop">
            <input type="file" multiple name="file" id="fileInput" class="hidden-input" @change="onChange()"
              ref="file" />

            <label for="fileInput" class="file-label text-center">
              <div v-if="isDragging">Release to drop files here.</div>
              <div v-else>Drop files here or <u>click here</u> to upload.</div>
              <div class="text-center">or</div>
              <div class="text-center mt-4">
                <button class="btn btn-outline-primary" @click="onPickFile">
                  Select Files
                </button>
                <input type="file" multiple name="file" id="fileInput" class="hidden-input" @change="onFilePicked()"
                  ref="fileInput" />
              </div>
            </label>
            <div class="preview-container mt-4 grid" v-if="files.length">
              <div v-for="file in files" :key="file.name" class="preview-card row">
                <div class="col-md-4 col-lg-12 col-sm-12">
                  <img style="border: none" class="preview-img" :src="generateURL(file)" />
                </div>
                <div class="col-sm-8 col-md-12 col-lg-12">
                  <p>
                    {{ file.name }}
                  </p>
                  <!-- <p>
                
                  {{ Math.round(file.size / 1000) + "kb" }}
                </p> -->
                  <div>
                    <Icon name="carbon:close-filled" class="icon-size" type="button"
                      @click="remove(files.indexOf(file))" title="Remove file"
                      style="cursor: pointer; font-size: 20px" />
                  </div>
                </div>
              </div>
              <div class="m-2">
                <button class="btn btn-primary" @click.prevent="uploadFiles">
                  Upload
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
</template>

<script>
  import axios from "axios";
  export default {
    data() {
      return {
        image: null,
        isDragging: false,
        files: [],
      };
    },
    methods: {
      // onChange() {
      //   this.files.push(...this.$refs.file.files);
      // },
      onChange() {
        const self = this;
        let incomingFiles = Array.from(this.$refs.file.files);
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
      dragover(e) {
        e.preventDefault();
        this.isDragging = true;
      },
      dragleave() {
        this.isDragging = false;
      },
      drop(e) {
        e.preventDefault();
        this.$refs.file.files = e.dataTransfer.files;
        this.onChange();
        this.isDragging = false;
      },
      remove(i) {
        this.files.splice(i, 1);
      },
      generateURL(file) {
        let fileSrc = URL.createObjectURL(file);
        setTimeout(() => {
          URL.revokeObjectURL(fileSrc);
        }, 1000);
        return fileSrc;
      },
      onPickFile() {
        this.$refs.fileInput.click();
      },
      onFilePicked() {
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
      async uploadFiles() {
        const files = this.files;
        files.map(async (file) => {
          let formData = new FormData();
          formData.append("file", file);
          formData.append("filename", file.name);
          formData.append("author", localStorage.getItem("user_name"));
          let token = localStorage.getItem("token");
          const { $toast } = useNuxtApp();
          await axios({
            method: "POST",
            url: "http://localhost:8080/api/upload",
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
                setTimeout(() => {
                  window.location.reload();
                }, 500);
              } else {
                $toast.error(res.data.message, { position: "top-right" });
              }
            })
            .catch((error) => {
              console.log(error);
            });
        });

      },
    },
  };
</script>
<style scoped>
  .main {
    display: flex;
    flex-grow: 1;
    align-items: center;
    height: 100vh;
    justify-content: center;
    text-align: center;
  }

  .dropzone-container {
    padding: 4rem;
    background: #f7fafc;
    border: 2px dashed;
    border-color: #9e9e9e;
  }

  .hidden-input {
    opacity: 0;
    overflow: hidden;
    position: absolute;
    width: 1px;
    height: 1px;
  }

  .file-label {
    font-size: 20px;
    display: block;
    cursor: pointer;
  }

  .preview-container {
    display: flex;
    margin-top: 2rem;
  }

  .preview-card {
    display: flex;
    border: 1px solid #a2a2a2;
    border-radius: 10px;
    padding: 5px;
    margin-left: 5px;
  }

  .preview-img {
    width: 50px;
    height: 50px;
    border-radius: 5px;
    border: 1px solid #a2a2a2;
    background-color: #a2a2a2;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    grid-gap: 10px;
  }

  @media only screen and (max-width: 480px) {
    .grid {
      display: grid;
      grid-template-columns: repeat(1, 1fr);
      grid-gap: 10px;
    }
  }

  @media only screen and (min-width: 481px) and (max-width: 660px) {
    .grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      grid-gap: 10px;
    }
  }

  @media only screen and (min-width: 661px) and (max-width: 990px) {
    .grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      grid-gap: 10px;
    }
  }

  @media only screen and (min-width: 991px) and (max-width: 1240px) {
    .grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      grid-gap: 10px;
    }
  }
</style>