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
  import { BaseURL, AssetURL } from "../utils/data.js"
  import $ from 'jquery';

  export default {
    async asyncData({ params }) {
      if (params.id == undefined) {
        const ajaxdata = (await axios.get(BaseURL + "/published/home")).data;
      } else {
        const ajaxdata = (await axios.get(BaseURL + "/published/" + params.id)).data;
      }
      return { metadata: ajaxdata.alldetail };
    },
    name: "Index",
    data() {
      return {
        htmlContent: "",
        scripts: '',
        alldetail: [],
        asset_url: AssetURL,
      };
    },
    mounted() {
      this.fetchPage();

    },
    methods: {
      setHTML: function () {
        var obj = this.$refs.parent.children;

        var details = this.alldetail;
        $(obj[0]).find('head').prepend('<meta name="keywords" content="' + details.meta_keywords + '">');
        $(obj[0]).find('head').prepend('<meta name="description" content="' + details.meta_description + '">');
        $(obj[0]).find('head').prepend('<meta name="title" content="' + details.meta_title + '">');

        var img = $(obj[0]).find("img");
        for (var j = 0; j < img.length; j++) {
          var url = $(img[j].outerHTML).attr('src');
          console.log(url);
          if (url && !url.startsWith(this.asset_url)) {
            $(img[j]).attr('src', this.asset_url + url);
            // console.log(url);
          }
        }

        var link = $(obj[0]).find("link");
        for (var j = 0; j < link.length; j++) {
          var url = $(link[j].outerHTML).attr('href');
          if (url.indexOf("http") > -1) {
            // keep as it is
          } else {
            $(link[j]).attr('href', this.asset_url + url);
          }

        }

        var script = $(obj[0]).find("script");
        for (var i = 0; i < script.length; i++) {
          if ($(script[i].outerHTML).attr('src') == undefined || $(script[i].outerHTML).attr('src') == '') {
            var text = $(script[i]).text();
            $(script[i]).remove();
            var scriptElm = document.createElement('script');
            scriptElm.setAttribute('class', 'new-script');
            var inlineCode = document.createTextNode(text);
            scriptElm.appendChild(inlineCode);
            document.body.appendChild(scriptElm);
            console.log("inlineCode", inlineCode);
            
          } else {
            var url = $(script[i].outerHTML).attr('src');
            $(script[i]).remove();
            var scriptElm = document.createElement('script');
            scriptElm.setAttribute('class', 'new-script');
            if (url.indexOf("http") > -1) {
              scriptElm.setAttribute('src', url);
            } else {
              scriptElm.setAttribute('src', this.asset_url + url);
            }

            document.body.appendChild(scriptElm);
          }
        }

        var contactform = $(obj[0]).find("#contactform");
        var contactformbutton = $(obj[0]).find("#contactformbutton");
        var contactname = $(obj[0]).find("#contactname");
        var contactemail = $(obj[0]).find("#contactemail");
        var contactphone = $(obj[0]).find("#contactphone");
        var contactmessage = $(obj[0]).find("#contactmessage");
        $(contactformbutton).click(function () {
          var data = {
            'name': $(contactname).val(),
            'email': $(contactemail).val(),
            'phone': $(contactphone).val(),
            'message': $(contactmessage).val(),
          };
          const { $toast } = useNuxtApp();
          saveContactForm(data).then((res) => {
            if (res.statusCode === 200) {
              $toast.success(res.message, { position: "top-right" });
              $(contactname).val('');
              $(contactemail).val('');
              $(contactphone).val('');
              $(contactmessage).val('');
            } else {
              $toast.error(res.message, { position: "top-right" });
            }

          });
        });

        var forms = $(obj[0]).find("form");
        // for (var j = 0; j < forms.length; j++) {
        //   var id = this.makeid(5);
        //   $(forms[j]).attr('id', id);
        //   var doc = document;
        //   var button = $(doc).find('#' + id).find('button');
        //   var inputs = $(doc).find('#' + id).find('inputs');
        //   var textarea = $(doc).find('#' + id).find('textarea');
        //   var select = $(doc).find('#' + id).find('select');
        //   console.log(button);
        //   $($(doc).find('#' + id).find('button')[0]).click(function () {
        //     var data = {};
        //     for (var i = 0; i < $(doc).find('#' + id).find('input').length; i++) {
        //       data[$($(doc).find('#' + id).find('input')[i].outerHTML).attr('name')] = $($(doc).find('#' + id).find('input')[i]).val();
        //     }
        //     for (var t = 0; t < $(doc).find('#' + id).find('textarea').length; t++) {
        //       data[$($(doc).find('#' + id).find('textarea')[t].outerHTML).attr('name')] = $($(doc).find('#' + id).find('textarea')[t]).text();
        //     }
        //     for (var s = 0; s < $(doc).find('#' + id).find('select').length; s++) {
        //       data[$($(doc).find('#' + id).find('select')[s].outerHTML).attr('name')] = $($(doc).find('#' + id).find('select')[s]).val();
        //     }
        //     console.log(data);
        //   });
        // }

      },
      makeid: function (length) {
        let result = '';
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        const charactersLength = characters.length;
        let counter = 0;
        while (counter < length) {
          result += characters.charAt(Math.floor(Math.random() * charactersLength));
          counter += 1;
        }
        return result;
      },
      async fetchPage() {
        const route = useRoute();
        let res = '';
        if (route.params.id !== undefined) {
          res = await getSinglePageWithPageName(route.params.id);
        } else {
          res = await getSinglePageWithHomeFlag();
        }

        if (res !== '') {
          if (res.statusCode === 200) {
            if (res.alldetail.template !== undefined) {
              this.htmlContent = res.alldetail.template.header + res.data + res.alldetail.template.footer;
            } else {
              this.htmlContent = res.data;
            }
            this.alldetail = res.alldetail;
            if (this.htmlContent !== '') {
              var setHTMLHere = this.setHTML;
              setTimeout(setHTMLHere, 500);
            }
          } else if (route.params.id === undefined && res.statusCode === 404) {
            navigateTo('/home');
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