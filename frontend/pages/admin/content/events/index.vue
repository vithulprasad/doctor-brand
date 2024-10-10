<template>
    <div class="col-11 mx-auto py-4">
      <div class="row w-100 d-flex justify-content-between">
        <p class="fs-1 fw-bold w-auto">Events</p>
        <div class="widget-group w-auto d-flex">
          <button class="btn btn-success btn-sm my-auto" @click="addPage()">
            Create a Event
          </button>
        </div>
      </div>

      <EasyDataTable :headers="headers" :items="eventList">
        <template #item-featured_image="item">
          <media-player class="mplayerr" v-if="item?.featured_image?.includes('.mp4')" title="Sprite Fight"
            :src="generateURL(item?.featured_image)">
            <media-provider></media-provider>
            <!-- <media-video-layout
                  :thumbnails="generateURL(item?.featured_image)"
                ></media-video-layout> -->
          </media-player>
          <img v-else width="50" height="50" style="margin: 5px" :src="generateURL(item?.featured_image)" />
        </template>
        <template #item-id="item">
          <Icon name="uil:edit" class="icon-size ms-2" color="blue" @click="editPage(item.id)"
            style="cursor: pointer" />
        </template>
      </EasyDataTable>

      <Modal :show="userEditShow" :showClose="userEditHide" fullscreen="fullscreen">
        <template #header></template>
        <slot>

        </slot>
      </Modal>
    </div>
</template>

<script>
  import { AllEvents, SingleEvent, EditEvents } from "../../../utils/data";
  import "vidstack/player/styles/default/theme.css";
  import "vidstack/player/styles/default/layouts/video.css";
  import "vidstack/player";
  import "vidstack/player/layouts";
  import "vidstack/player/ui";
  const isOpen = ref(false);
  export default {
    middleware: "auth",
    name: "Events",

    props: {
      itemsPerPage: {
        type: Number,
        default: 5, // Adjust this based on your preference
      },
    },
    data() {
      return {
        isOpen,
        currentPage: 1,
        selectedImage: null,
        showaddpage: false,
        modalview: true,
        userEditShow: false,
        userEditHide: true,
        UpdateModal: "",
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
        files: [],
        event_name: "",
        start_date: "",
        end_date: "",
        description: "",
        eventList: [],
        assetsList: [],
        filteredMediaArray: [],
        addimagashow: false,
        hideimagashow: true,
        video: false,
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
        this.eventData();
        this.assetsData();
      }
    },
    computed: {
      totalPages() {
        return Math.ceil(this.assetsList.length / this.itemsPerPage);
      },
      paginatedProducts() {
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        return this.assetsList.slice(startIndex, endIndex);
      },
    },
    methods: {
      nextPage() {
        if (this.currentPage < this.totalPages) {
          this.currentPage += 1;
        }
      },
      prevPage() {
        if (this.currentPage > 1) {
          this.currentPage -= 1;
        }
      },
      getContent() {
        const content = this.$refs.richTextEditor.getContent();
        console.log(content);
      },
      addPage() {
        navigateTo("/admin/content/events/add");
        // this.showaddpage = true;
      },
      selectImage(imageId) {
        this.selectedImage = imageId;
      },
      async eventData() {
        let token = localStorage.getItem("token");
        let data = await AllEvents(token);
        if (data.statusCode === 200) {
          this.eventList = data.data;
        }
      },
      async assetsData() {
        let token = localStorage.getItem("token");
        let data = await AllAssets(token);
        if (data.statusCode === 200) {
          this.assetsList = data.data;
          this.filteredMediaArray = data.data;
          let check = this.assetsList.map((e) => {
            if (e.filename.includes(".mp4")) {
              return (this.video = true);
            }
          });
        }
      },
      showMediaModal() {
        this.addimagashow = true;
        // this.mediaIndex = index;
        this.assetsData();
        // this.$refs['media-modal'].show();
      },
      onChange(img) {
        this.featured_image = img;
        this.editData.featured_image = img;
        this.addimagashow = false;
      },

      async CreateEvent() {
        try {
          let token = localStorage.getItem("token");
          let payload = {
            event_name: this.event_name,
            featured_image: this.featured_image,
            start_date: this.start_date,
            end_date: this.end_date,
            description: this.description,
          };
          let res = await CreateEvents(token, payload);
          if (res.statusCode === 200) {
            this.showaddpage = false;
            this.eventData();
            this.selectedImage = null;
            this.currentPage = 1;
            $toast.success(res.message, { position: "top-right" });
          } else {
            $toast.error(res.message, { position: "top-right" });
          }
        } catch (error) {
          console.log("Error");
        }
      },
      async editPage(id) {
        navigateTo(`/admin/content/events/update/${id}`)
        this.userEditShow = true;
        this.UpdateModal = "Update";
        let token = localStorage.getItem("token");
        let data = await SingleEvent(token, id);
        if (data.statusCode === 200) {
          this.item = data.data;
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
      closeEditPage() {
        this.userEditShow = true;
      },
      async Edit() {
        const { $toast } = useNuxtApp();
        try {
          let token = localStorage.getItem("token");
          let payload = {
            id: this.editData.id,
            event_name: this.editData.event_name,
            featured_image: this.editData.featured_image,
            start_date: this.editData.start_date,
            end_date: this.editData.end_date,
            description: this.editData.description,
          };

          await EditEvents(token, payload).then((res) => {
            if (res.statusCode === 200) {
              this.userEditShow = false;
              this.eventData();
              this.selectedImage = null;
              this.currentPage = 1;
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
    gap: 50px;
    grid-template-columns: auto auto auto;
    background-color: #ddecdc;
    padding: 10px;
  }

  .grid-item {
    background-color: rgba(255, 255, 255, 0.8);
    border: 1px solid rgba(0, 0, 0, 0.8);
    padding: 20px;
    font-size: 30px;
    text-align: center;
    width: 300px;
    height: 300px;
  }

  .grid-item img {
    width: 300;
    height: 240px;
  }

  .grid-item p {
    font-size: 20px;
  }

  .mplayerr {
    width: 50px;
    height: 50px;
  }

  .mplayerrr {
    width: 300px;
    height: 200px;
  }
</style>