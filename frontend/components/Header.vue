<template>
  <div>
    <nav class="navbar navbar-expand-lg sticky-top bg-white shadow-sm">
      <div class="container-fluid">
        <a class="navbar-brand" href="#"><b>CMS Editor</b></a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarSupportedContent">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item" :style="{ display: !isLoggedIn ? 'none' : '' }">
              <a class="nav-link" aria-current="page" href="/admin">Dashboard</a>
            </li>
            <li class="nav-item" :style="{ display: !isLoggedIn ? 'none' : '' }">
              <a class="nav-link" href="/admin/page">Pages</a>
            </li>

            <li class="nav-item dropdown" :style="{ display: !isLoggedIn ? 'none' : '' }">
              <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown"
                aria-expanded="false"  id="dropdownMenuButton1">
                Content
              </a>
              <ul class="dropdown-menu"  aria-labelledby="dropdownMenuButton1">
                <li>
                  <a class="dropdown-item" href="/admin/content/asset">Asstes</a>
                </li>
                <li>
                  <a class="dropdown-item" href="/admin/content/category">Categories</a>
                </li>
                <li>
                  <a class="dropdown-item" href="/admin/content/events">Events</a>
                </li>
                <li>
                  <a class="dropdown-item" href="/admin/content/blogs">Blogs</a>
                </li>
                <!-- <li>
                                <hr class="dropdown-divider">
                            </li> -->
                <!-- <li><a class="dropdown-item" href="#">Something else here</a></li> -->
              </ul>
            </li>
            <li class="nav-item dropdown" :style="{ display: !isLoggedIn ? 'none' : '' }">
              <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown"
                aria-expanded="false" id="dropdownMenuButton2">
                Administration
              </a>
              <ul class="dropdown-menu" aria-labelledby="dropdownMenuButton2">
                <li><a class="dropdown-item" href="/admin/users">User</a></li>
                <li>
                  <a class="dropdown-item" href="/admin/role_permission">Role & Permissions</a>
                </li>

                <!-- <li>
                                <hr class="dropdown-divider">
                            </li> -->
                <!-- <li><a class="dropdown-item" href="#">Something else here</a></li> -->
              </ul>
            </li>
            <!-- <li class="nav-item">
                        <a class="nav-link disabled">Disabled</a>
                    </li> -->
          </ul>
          <form class="d-flex" role="search">
            <div v-if="isLoggedIn">
              <button class="btn btn-outline-success me-3" type="submit">
                {{ first_name }}
              </button>
              <button class="btn btn-outline-success me-3" type="submit" @click.prevent="logoutUser()">
                Logout
              </button>
              <!-- <button class="btn btn-outline-success me-3" type="submit">
              Register
            </button>

            <button class="btn btn-outline-success">
              <a class="nav-link" aria-current="page" href="/login"> Login </a>
            </button> -->
            </div>
            <div v-else>
              <!-- <button class="btn btn-outline-success me-3">
                <a class="nav-link" aria-current="page" href="/register"
                  >Register</a
                >
              </button> -->

              <!-- <button class="btn btn-outline-success">
                <a class="nav-link" aria-current="page" href="/login">Login</a>
              </button> -->
            </div>
          </form>
          <!-- <form class="d-flex" role="search">
                    <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search">
                    <button class="btn btn-outline-success" type="submit">Search</button>
                </form> -->
        </div>
      </div>
    </nav>
  </div>
</template>
<style scoped>
  header,
  h2 {
    margin-bottom: 20px;
  }
</style>
<script>
  import { useUserStore } from "~~/stores/user";
  const userStore = useUserStore();
  import { storeToRefs } from "pinia";
  const { isLoggedIn, first_name } = storeToRefs(userStore);

  export default {
    middleware: "auth",
    data() {
      return {
        item: [],
        first_name,
        isLoggedIn,
      };
    },
    mounted() {
      let token = localStorage.getItem("token");
      if (!token) {
        navigateTo("/admin/login");
      } else {
        this.userDetails();
        setTimeout(function () {
          navigateTo("/admin/login")
          localStorage.clear();
        }, 1000 * 60 * 60 * 24);
      }
      // 86400
    },
    methods: {
      async userDetails() {
        await userStore.getUser();
      },

      async logoutUser() {
        let res = confirm("Are you sure you want to sign out?");
        try {
          if (res) {
            await userStore.logout();
            navigateTo("/admin/login");
            return;
          }
        } catch (error) {
          console.log(error);
        }
      },
    },
  };

  // console.log(userStore.user.data.first_name)
  // export default {
  //   name: "Header",
  //   data(){
  //     userStore.user

  //   },

  // };
</script>