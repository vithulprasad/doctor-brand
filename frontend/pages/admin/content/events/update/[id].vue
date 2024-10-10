<template>
    <div class="col-11 mx-auto py-4">
      <div class="row">
        <div class="col-6">
          <h1 class="mb-3">Update Event</h1>
        </div>
        <div class="col-6 text-end">
          <button class="btn btn-warning" @click="navigateTo('/admin/content/events')">
            Back
          </button>
        </div>
        <form name="eventcreate_page" style="border: 0.2px solid black; padding: 40px" id="eventcreate_page"
          method="post">
          <div class="col-md-12 mx-auto">
            <div class="mb-3">
              <label class="form-label">Event Name</label>
              <input class="form-control me-2" type="text" aria-label="Event Name" v-model="editData.event_name"
                autofocus />
            </div>
          </div>
          <div class="col-md-12 mx-auto">
            <div class="row">
              <div class="col-md-6 mx-auto">
                <div class="mb-3">
                  <label class="form-label">Start Date</label>
                  <input class="form-control me-2" type="date" aria-label="Start Date" v-model="editData.start_date" />
                </div>
              </div>

              <div class="col-md-6 mx-auto">
                <div class="mb-3">
                  <label class="form-label">End Date</label>
                  <input class="form-control me-2" type="date" aria-label="End Date" v-model="editData.end_date" />
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-12 mx-auto">
            <div class="mb-3">
              <div class="row">
                <label class="form-label">Featured Image</label>
              </div>
              <div v-if="editData.featured_image.includes('.mp4')">
                <media-player class="mplayerr" title="Sprite Fight" :src="generateURL(editData.featured_image)">
                  <media-provider></media-provider>
                  <media-video-layout :thumbnails="generateURL(editData.featured_image)"></media-video-layout>
                </media-player>
              </div>
              <div v-else>
                <img width="100" height="100" :src="generateURL(editData.featured_image)" />
              </div>

            </div>
            <button class="btn btn-success mb-4" @click.prevent="showMediaModal()">
              Change Image
            </button>

            <Modal :show="addimagashow" :showClose="hideimagashow" fullscreen="fullscreen">
              <template #header></template>
              <slot>
                <div class="row m-3">
                  <div class="col-6">
                    <label>Show </label>
                    <select class="m-2" @input="handleChange">
                      <option class="m-2" value="10">10</option>
                      <option class="m-2" value="25">25</option>
                      <option class="m-2" value="50">50</option>
                    </select>
                    <label> entries</label>
                  </div>
                  <div class="col-6 text-end">
                    <input placeholder="Search..." class="form-control me-2" v-model="searchTerm" />
                  </div>
                </div>
                <div class="grid-container">
                  <div v-for="file in currentPageItems" :key="file.id">
                    <div class="grid-item">
                      <media-player class="mplayer" v-if="file?.file?.includes('.mp4')" title="Sprite Fight"
                        :src="generateURL(file.file)" @click.prevent="onChange(file.file)">
                        <media-provider></media-provider>
                        <media-video-layout :thumbnails="generateURL(file.file)"></media-video-layout>
                      </media-player>
                      <img v-else :src="generateURL(file.file)" :alt="file.altname" style="width: 100%"
                        @click.prevent="onChange(file.file)" />
                      <p>{{ file.filename }}</p>
                    </div>
                  </div>

                </div>
                <div class="row m-3">
                  <div class="col-6"></div>
                  <div class="col-6 text-end">
                    <button class="btn btn-primary" @click.prevent="changePage(currentPage - 1)"
                      :disabled="currentPage === 1">
                      Previous
                    </button>
                    <span class="m-2">{{ currentPage }} / {{ totalPages }}</span>
                    <button class="btn btn-primary" @click.prevent="changePage(currentPage + 1)"
                      :disabled="currentPage === totalPages">
                      Next
                    </button>
                  </div>

                </div>
              </slot>
            </Modal>
          </div>
          <div class="col-md-12 mx-auto">
            <div class="mb-3">
              <label class="form-label">Description</label>
              <TextEditor :content="editData.description" />
            </div>
          </div>
          <div class="col-md-12 mx-auto">
            <div class="mb-1">
              <button type="button" style="background-color: rgb(73, 192, 73)" class="btn" @click.prevent="Edit()">
                Update
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
</template>
<script>

  import { SingleEvent, EditEvents } from "../../../utils/data";
  import TextEditor from "~/components/TextEditor.vue";
  import "vidstack/player/styles/default/theme.css";
  import "vidstack/player/styles/default/layouts/video.css";
  import "vidstack/player";
  import "vidstack/player/layouts";
  import "vidstack/player/ui";
  export default {
    name: "EventsUpdate",
    components: {
      TextEditor,
    },

    data() {
      return {
        headers: [
          { text: "FEATURED IMAGE", value: "featured_image" },
          { text: "NAME", value: "event_name" },
          { text: "START DATE", value: "start_date" },
          { text: "END DATE", value: "end_date" },
          { text: "ACTION", value: "id" },
        ],
        editData: {
          id: "",
          event_name: "",
          featured_image: "",
          start_date: "",
          end_date: "",
          description: "",
        },
        addimagashow: false,
        hideimagashow: true,
        currentPage: ref(1),
        itemsPerPage: ref(10),
        dataArray: ref([]),
        searchTerm: ref(""),
      };
    },
    mounted() {
      let token = localStorage.getItem("token");
      const expiry = JSON.parse(atob(token.split(".")[1])).exp;
      let check = Math.floor(new Date().getTime() / 1000) >= expiry;
      if (!token || check === true) {
        navigateTo("/admin/login");
        localStorage.clear();
        navigateTo("/admin/login");
      } else {
        const route = useRoute();
        this.assetsData();
        this.editPage(route.params.id)
      }
    },
    computed: {
      totalPages() {
        return Math.ceil(this.dataArray.length / this.itemsPerPage);
      },
      currentPageItems() {
        if (this.searchTerm) {
          let data = this.dataArray.filter((item) =>
            item.filename.toLowerCase().includes(this.searchTerm.toLowerCase())
          );
          const startIndex = (this.currentPage - 1) * this.itemsPerPage;
          const endIndex = startIndex + this.itemsPerPage;
          return data.slice(startIndex, endIndex);
        } else {
          const startIndex = (this.currentPage - 1) * this.itemsPerPage;
          const endIndex = startIndex + this.itemsPerPage;
          return this.dataArray.slice(startIndex, endIndex);
        }
      },
    },
    methods: {
      changePage(page) {
        if (page >= 1 && page <= this.totalPages) {
          this.currentPage = page;
        }
      },
      handleChange(e) {
        return (this.itemsPerPage = e.target.value);
      },

      async assetsData() {
        let token = localStorage.getItem("token");
        let data = await AllAssets(token);
        if (data.statusCode === 200) {
          this.dataArray = data.data;
        }
      },
      showMediaModal() {
        this.addimagashow = true;
        this.assetsData();
        // this.$refs['media-modal'].show();
      },
      onChange(img) {
        this.editData.featured_image = img;
        this.addimagashow = false;
      },

      async editPage(id) {
        let token = localStorage.getItem("token");
        let data = await SingleEvent(token, id);
        if (data.statusCode === 200) {
          this.editData = {
            id: data.data.id,
            event_name: data.data.event_name,
            featured_image: data.data.featured_image,
            start_date: data.data.start_date,
            end_date: data.data.end_date,
            description: data.data.description,
          };
        }
      },

      async Edit() {
        const { $toast } = useNuxtApp();
        try {
          let token = localStorage.getItem("token");
          let cont = localStorage.getItem("content")
          let payload = {
            id: this.editData.id,
            event_name: this.editData.event_name,
            featured_image: this.editData.featured_image,
            start_date: this.editData.start_date,
            end_date: this.editData.end_date,
            description: cont,
          };

          await EditEvents(token, payload).then((res) => {
            if (res.statusCode === 200) {
              this.userEditShow = false;
              this.eventData();
              this.selectedImage = null;
              this.currentPage = 1;
              localStorage.removeItem("content");
              $toast.success(res.message, { position: "top-right" });
            } else {
              $toast.error(res.message, { position: "top-right" });
            }
          });
        } catch (error) {
          console.log("Error");
        }
      },
      generateURL(image) {
        return `http://localhost:8080/${image}`;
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

  .button-88 {
    display: flex;
    align-items: center;
    font-family: inherit;
    font-weight: 500;
    font-size: 16px;
    padding: 0.7em 1.4em 0.7em 1.1em;
    color: white;
    background: #ad5389;
    background: linear-gradient(0deg,
        rgba(20, 167, 62, 1) 0%,
        rgba(102, 247, 113, 1) 100%);
    border: none;
    box-shadow: 0 0.7em 1.5em -0.5em #14a73e98;
    letter-spacing: 0.05em;
    border-radius: 20em;
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    touch-action: manipulation;
  }

  .button-88:hover {
    box-shadow: 0 0.5em 1.5em -0.5em #14a73e98;
  }

  .button-88:active {
    box-shadow: 0 0.3em 1em -0.5em #14a73e98;
  }

  .grid-container {
    display: grid;
    gap: 20px;
    grid-template-columns: repeat(4, 1fr);
    background-color: #ddecdc;
    padding: 10px;
  }

  .grid-item {
    background-color: rgba(255, 255, 255, 0.8);
    border: 1px solid rgba(0, 0, 0, 0.8);
    padding: 20px;
    margin: 15px;
    font-size: 30px;
    text-align: center;
    width: 300px;
    height: 300px;
  }

  .grid-item .mplayer {
    width: 300;
    height: 140px;
  }

  .grid-item img {
    width: 300;
    height: 240px;
  }

  .grid-item p {
    font-size: 20px;
  }

  @media only screen and (max-width: 320px) {
    .grid-container {
      grid-template-columns: repeat(1, 1fr);
    }

    .grid-item {
      margin: 20px;
      font-size: 20px;
      text-align: center;
      width: 200px;
      height: 150px;
    }

    .grid-item img {
      width: 200px;
      height: 100px;
    }

    .grid-item p {
      font-size: 15px;
    }
  }

  @media only screen and (min-width: 321px) and (max-width: 375px) {
    .grid-container {
      grid-template-columns: repeat(1, 1fr);
    }

    .grid-item {
      margin: 20px;
      font-size: 20px;
      text-align: center;
      width: 250px;
      height: 150px;
    }

    .grid-item img {
      width: 200px;
      height: 100px;
    }

    .grid-item p {
      font-size: 15px;
    }
  }

  @media only screen and (min-width: 376px) and (max-width: 480px) {
    .grid-container {
      grid-template-columns: repeat(1, 1fr);
    }

    .grid-item {
      margin: 20px;
      font-size: 20px;
      text-align: center;
      width: 300px;
      height: 200px;
    }

    .grid-item img {
      width: 300px;
      height: 150px;
    }

    .grid-item p {
      font-size: 15px;
    }
  }

  @media only screen and (min-width: 481px) and (max-width: 768px) {
    .grid-container {
      grid-template-columns: repeat(2, 1fr);
    }

    .grid-item {
      margin: 20px;
      font-size: 20px;
      text-align: center;
      width: 300px;
      height: 200px;
    }

    .grid-item img {
      width: 300px;
      height: 150px;
    }

    .grid-item p {
      font-size: 15px;
    }
  }

  @media only screen and (min-width: 769px) and (max-width: 1024px) {
    .grid-container {
      grid-template-columns: repeat(3, 1fr);
    }

    .grid-item {
      margin: 20px;
      font-size: 20px;
      text-align: center;
      width: 250px;
      height: 200px;
    }

    .grid-item img {
      width: 300px;
      height: 150px;
    }

    .grid-item p {
      font-size: 15px;
    }
  }

  @media only screen and (min-width: 1025px) and (max-width: 1440px) {
    .grid-container {
      grid-template-columns: repeat(4, 1fr);
    }

    .grid-item {
      margin: 20px;
      font-size: 20px;
      text-align: center;
      width: 250px;
      height: 200px;
    }

    .grid-item img {
      width: 300px;
      height: 150px;
    }

    .grid-item p {
      font-size: 15px;
    }
  }

  @media only screen and (min-width: 1441x) and (max-width: 2560px) {
    .grid-container {
      grid-template-columns: repeat(5, 1fr);
    }

    .grid-item {
      margin: 20px;
      font-size: 20px;
      text-align: center;
      width: 350px;
      height: 250px;
    }

    .grid-item img {
      width: 350px;
      height: 150px;
    }

    .grid-item p {
      font-size: 15px;
    }
  }

  .pagination-container {
    display: flex;
    column-gap: 10px;
  }

  .paginate-buttons {
    height: 40px;
    width: 40px;
    border-radius: 20px;
    cursor: pointer;
    background-color: rgb(242, 242, 242);
    border: 1px solid rgb(217, 217, 217);
    color: black;
  }

  .paginate-buttons:hover {
    background-color: #d8d8d8;
  }

  .active-page {
    background-color: #3498db;
    border: 1px solid #3498db;
    color: white;
  }

  .active-page:hover {
    background-color: #2988c8;
  }

  .mplayerr {
    width: 300px;
    height: 200px;
  }
</style>