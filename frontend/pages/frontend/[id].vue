<template>
  <NuxtLayout name="pageload">
    <div ref="parent">
      <div ref="mainHTML" class="mainHTML" v-if="htmlContent" v-html="htmlContent"></div>
      <div v-else>Loading...</div>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
  definePageMeta({
    layout: false,
  })
</script>

<script lang="ts">
  import { BaseURL } from "../../utils/data.js"
  import $ from 'jquery';
  export default {
    async asyncData({ params }) {
      console.log(params);
      const ajaxdata = (await axios.get(BaseURL + "/published/" + params.id)).data;
      return { metadata: ajaxdata.alldetail };
    },
    middleware: "auth",
    name: "Index",
    data() {
      return {
        htmlContent: "",
        scripts: '',
        alldetail: [],
      };
    },
    mounted() {
      let token = localStorage.getItem("token");
      const expiry = JSON.parse(atob(token.split(".")[1])).exp;
      let check = Math.floor(new Date().getTime() / 1000) >= expiry;
      if (!token || check === true) {
        navigateTo("/admin/login");
        localStorage.clear();
      } else {

        this.fetchPage();
        // var scriptElm = document.createElement('script');
        // scriptElm.setAttribute('class', 'class-name');
        // var inlineCode = document.createTextNode('alert("hello world")');
        // scriptElm.appendChild(inlineCode); 
        // document.body.appendChild(scriptElm);

      }
    },
    methods: {
      async fetchPage() {
        const route = useRoute();
        let token = localStorage.getItem("token");
        let res = await getSinglePageWithPageName(token, route.params.id);
        if (res.statusCode === 200) {
          this.htmlContent = res.data;
          this.alldetail = res.alldetail;
          if (this.htmlContent !== '') {
            var obj = this.$refs.parent.children;
            var details = this.alldetail;
            setTimeout(function () {
              $('head').prepend('<meta name="keywords" content="'+details.meta_keywords+'">');
              $('head').prepend('<meta name="description" content="'+details.meta_description+'">');
              $('head').prepend('<meta name="title" content="'+details.meta_title+'">');
              var script = $(obj[0]).find("script").text();
              $(obj[0]).find("script").remove();
              var scriptElm = document.createElement('script');
              scriptElm.setAttribute('class', 'new-script');
              var inlineCode = document.createTextNode(script);
              scriptElm.appendChild(inlineCode);
              document.body.appendChild(scriptElm);
            }, 1000);
          }
        }
      },
    },
    head() {
    return {
      title: this.metadata.meta_title,
      meta: [
        {
          hid: `description`,
          name: "description",
          content: this.metadata.meta_description,
        },
        {
          hid: `keywords`,
          name: "keywords",
          keywords: this.metadata.meta_keywords
        }
      ],
    };
  },
  };
</script>