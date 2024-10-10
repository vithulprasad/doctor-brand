<template>
    <div class="col-11 mx-auto py-4">
      <div class="row">
        <div class="col-6">
          <h1 class="mb-3">Create a Blog</h1>
        </div>
        <div class="col-6 text-end">
          <button class="btn btn-warning" @click="navigateTo('/admin/content/blogs')">
            Back
          </button>
        </div>
        <form name="event_page" style="border: 0.2px solid black; padding: 40px" id="event_page" method="post">
          <div class="row">
            <div class="col-md-4 mx-auto">
              <div class="mb-3">
                <label class="form-label">Title</label>
                <input class="form-control me-2" type="text" v-model="addBlog.title" autofocus />
              </div>
            </div>
            <div class="col-md-4 mx-auto">
              <div class="mb-3">
                <label class="form-label">Category</label>
                <select class="dropdown form-control me-2" v-model="addBlog.category_id">
                  <option value="">- Select Category -</option>
                  <option v-for="category in categories" :key="category.id" :value="category.id">
                    {{ category.category_name }}
                  </option>
                </select>
              </div>
            </div>
            <div class="col-md-4 mx-auto">
              <div class="mb-3">
                <label class="form-label"> Date</label>
                <input class="form-control me-2" type="date" v-model="addBlog.date" />
              </div>
            </div>
          </div>
          <div class="col-md-12 mx-auto">
            <div class="mb-3">
              <label class="form-label">Content</label>
              <TextEditor />
            </div>
          </div>
          <div v-if="addimage === true">
            <div class="row">
              <div class="col-md-6 mx-auto">
                <div class="mb-3">
                  <label class="form-label">Image Title</label>
                  <input class="form-control me-2" type="text" v-model="addBlog.image_title" autofocus />
                </div>
              </div>
              <div class="col-md-6 mx-auto">
                <div class="mb-3">
                  <div class="row">
                    <label class="form-label">Image</label>
                  </div>
                  <div v-if="addBlog.image?.includes('.mp4')">
                    <media-player class="mplayerr" title="Sprite Fight" :src="generateURL(addBlog.image)">
                      <media-provider></media-provider>
                      <media-video-layout :thumbnails="generateURL(addBlog.image)"></media-video-layout>
                    </media-player>
                  </div>
                  <div v-else>
                    <img v-if="addBlog.image" width="100" height="100" :src="generateURL(addBlog.image)" />
                    <button v-else class="btn btn-success" @click.prevent="showMediaModal()">
                      Add Image
                    </button>
                  </div>

                </div>
              </div>
              <div class="col-md-6">
                <div class="mb-3">
                  <label class="form-label"> Image Alt Text</label>
                  <input class="form-control me-2" type="text" v-model="addBlog.image_alt_text" />
                </div>
              </div>
            </div>
            <div class="col-md-12 mx-auto">
              <div class="mb-3">
                <label class="form-label">Image Description</label>

                <textarea class="form-control me-2" v-model="addBlog.image_description" type="text" rows="7"></textarea>
              </div>
            </div>
          </div>
          <div v-if="addmeta === true">
            <div class="row">
              <div class="col-md-6 mx-auto">
                <div class="mb-3">
                  <label class="form-label">Meta Title</label>
                  <input class="form-control me-2" type="text" v-model="addBlog.meta_title" />
                </div>
              </div>
              <div class="col-md-6 mx-auto">
                <div class="mb-3">
                  <div class="row">
                    <label class="form-label">Key words</label>
                  </div>
                  <Chip />

                  <!-- <input
                      class="form-control me-2"
                      type="text"
                      aria-label="Event Name"
                      v-model="addBlog.kw"
                    /> -->
                </div>
              </div>
            </div>
            <div class="col-md-12 mx-auto">
              <div class="mb-3">
                <label class="form-label">Meta Description</label>
                <textarea class="form-control me-2" v-model="addBlog.meta_description" type="text" rows="7"></textarea>
              </div>
            </div>
          </div>
          <div v-if="addsocial === true">
            <div class="row">
              <div class="col-md-4 mx-auto">
                <div class="mb-3">
                  <label class="form-label">Facebook</label>
                  <input class="form-control me-2" type="text" v-model="addBlog.facebook" />
                </div>
              </div>
              <div class="col-md-4 mx-auto">
                <div class="mb-3">
                  <label class="form-label">Twitter</label>
                  <input class="form-control me-2" type="text" v-model="addBlog.twitter" />
                </div>
              </div>
              <div class="col-md-4 mx-auto">
                <div class="mb-3">
                  <label class="form-label">Whatsapp</label>
                  <input class="form-control me-2" type="text" v-model="addBlog.whatsapp" />
                </div>
              </div>
            </div>
          </div>

          <div class="col-md-12 mx-auto">
            <div class="add_button mb-3">
              <button v-if="addimage === false" @click.prevent="addImageModal()" class="btn btn-outline-primary"
                style="border-radius: 20px">
                + Add Image
              </button>

              <button class="btn btn-outline-primary ms-2" style="border-radius: 20px" v-if="addmeta === false"
                @click.prevent="addMetaModal()">
                + Add Meta Data
              </button>

              <button class="btn btn-outline-primary ms-2" style="border-radius: 20px" v-if="addsocial === false"
                @click.prevent="addSocialModal()">
                + Add Social Links
              </button>
            </div>
          </div>

          <div class="col-md-12 mx-auto">
            <div class="mb-1">
              <button type="button" style="background-color: rgb(73, 192, 73)" class="btn"
                @click.prevent="CreateBlog()">
                Create
              </button>
            </div>
          </div>
        </form>
      </div>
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
              <input placeholder="Search..." v-model="searchTerm" class="form-control me-2" />
            </div>
          </div>
          <div class="grid-container">
            <div v-for="file in currentPageItems" :key="file.id">
              <div class="grid-item">
                <media-player class="mplayer" v-if="file?.file?.includes('.mp4')" title="Sprite Fight"
                  :src="generateURL(file.file)" @click.prevent="onChange(file)">
                  <media-provider></media-provider>
                  <media-video-layout :thumbnails="generateURL(file.file)"></media-video-layout>
                </media-player>
                <img v-else :src="generateURL(file.file)" :alt="file.altname" style="width: 100%"
                  @click.prevent="onChange(file)" />
                <p style="cursor: pointer" @click.prevent="onChange(file)">{{ file.filename }}</p>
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
</template>
<script>
  import TextEditor from "~/components/TextEditor.vue";
  import "primevue/resources/themes/lara-light-green/theme.css";
  import { AllAssets, CreateBlogs } from "../../../../utils/data.js";
  import "vidstack/player/styles/default/theme.css";
  import "vidstack/player/styles/default/layouts/video.css";
  import "vidstack/player";
  import "vidstack/player/layouts";
  import "vidstack/player/ui";
  import Chip from "~/components/Chip.vue";
  import { useUserStore } from "~~/stores/user";

  export default {
    middleware: "auth",
    name: "BlogAdd",
    components: {
      TextEditor,
      Chip,
    },
    data() {
      return {
        addimage: false,
        addmeta: false,
        addsocial: false,
        categories: [],
        addBlog: {
          category_id: "",
          title: "",
          date: "",
          image_ref: 0,
          image: "",
          image_title: "",
          image_description: "",
          image_alt_text: "",
          categories: "",
          meta_title: "",
          meta_description: "",
          author_username: "",
          slug: "",
          facebook: "",
          twitter: "",
          whatsapp: "",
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
      if (!token) {
        navigateTo("/admin/login");
      } else {
        this.fetchCategories();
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
      async fetchCategories() {
        let token = localStorage.getItem("token");
        await AllCategories(token).then((res) => {
          this.categories = res.data;
        });
      },
      async assetsData() {
        let token = localStorage.getItem("token");
        let data = await AllAssets(token);
        if (data.statusCode === 200) {
          this.dataArray = data.data;
        }
      },
      showMediaModal() {
        this.addimage = false;
        this.addimagashow = true;
        this.assetsData();
      },
      addImageModal() {
        this.addimage = true;
      },
      addMetaModal() {
        this.addmeta = true;
      },
      addSocialModal() {
        this.addsocial = true;
      },
      onChange(img) {
        this.addBlog.image = img.file;
        this.addBlog.image_ref = img.id;
        this.addimagashow = false;
        this.addimage = true;
      },
      async CreateBlog() {
        try {
          const { $toast } = useNuxtApp();
          let token = localStorage.getItem("token");
          let content = localStorage.getItem("content");
          const userStore = useUserStore();
          let data = await userStore.getChip();
          let payload = {
            category_id: this.addBlog.category_id,
            title: this.addBlog.title,
            content: content,
            date: this.addBlog.date,
            image_ref: this.addBlog.image_ref,
            image: this.addBlog.image,
            image_title: this.addBlog.image_title,
            image_description: this.addBlog.image_description,
            image_alt_text: this.addBlog.image_alt_text,
            categories: this.addBlog.categories,
            tags: data,
            meta_title: this.addBlog.meta_title,
            meta_description: this.addBlog.meta_description,
            author_username: this.addBlog.author_username,
            facebook: this.addBlog.facebook,
            twitter: this.addBlog.twitter,
            whatsapp: this.addBlog.whatsapp,
          };
          console.log(payload)
          let res = await CreateBlogs(token, payload);
          if (res.statusCode === 200) {
            $toast.success(res.message, { position: "top-right" });
            navigateTo('/admin/content/blogs')
            localStorage.removeItem("blogContent")
            localStorage.removeItem("content")
          } else {
            $toast.error(res.message, { position: "top-right" });
          }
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
<style>
  .add_button {
    display: flex;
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
    height: 230px;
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

    .grid-item .mplayer {
      width: 200;
      height: 100px;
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

    .grid-item .mplayer {
      width: 200;
      height: 100px;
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

    .grid-item .mplayer {
      width: 300;
      height: 140px;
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

    .grid-item .mplayer {
      width: 300;
      height: 140px;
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

    .grid-item .mplayer {
      width: 300;
      height: 140px;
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

    .grid-item .mplayer {
      width: 300;
      height: 140px;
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

    .grid-item .mplayer {
      width: 300;
      height: 140px;
    }
  }

  .mplayerr {
    width: 300px;
    height: 200px;
  }
</style>