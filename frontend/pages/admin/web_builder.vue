<template>
  <NuxtLayout name="pageload">
    <div>
      <div id="gjs"></div>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
  definePageMeta({
    layout: false,
  })
</script>

<script lang="ts">
  import { BaseURL, AddPage, EditPage, AssetURL } from "../../utils/data.js";
  import grapesjs from "grapesjs";
  import "grapesjs/dist/css/grapes.min.css";
  import plugin from "grapesjs-blocks-basic";
  import plugin1 from "grapesjs-preset-webpage";
  import loadBlocks from "../plugins/swiper/blocks";
  import $ from 'jquery';

  export default {
    name: "WebBuilder",
    data() {
      return {
        editor: "",
        base_url: BaseURL,
        items: {},
        asset_url: AssetURL,
      };
    },
    mounted() {
      let token = localStorage.getItem("token");
      const expiry = JSON.parse(atob(token.split(".")[1])).exp;
      let check = Math.floor(new Date().getTime() / 1000) >= expiry
      if (!token || check === true) {
        navigateTo("/admin/login");
        localStorage.clear()
      } else {

        function myPlugin(editor) {
          loadBlocks(editor);
        }
        // if(process.client){
        //   document.addEventListener('DOMContentLoaded', function() {
        this.editor = grapesjs.init({
          allowScripts: 1,
          container: "#gjs",
          height: "900px",
          width: "100%",
          plugins: [plugin, plugin1, myPlugin],
          pluginsOpts: {
            swiperComponent: {},
          },
          storageManager: {
            id: "gjs-",
            type: "remote",
            // stepsBeforeSave: 1,
            contentTypeJson: true,
            autosave: false,
            // storeComponents: true,
            // storeStyles: true,
            // storeHtml: true,
            // storeCss: true,
            // urlLoad:this.items.data,
            // onStore:this.items.data
            // options: {
            //   remote: {
            //     urlLoad: this.base_url+'/page/'+this.$route.query.id,
            // urlLoad: 'http://load/endpoint',
            // urlStore: 'http://localhost:8080/api/tutorials',
            // onStore: data => ({ data }),
            //     onLoad: result => result.data,
            //   }
            // }
          },
          deviceManager: {
            devices: [
              {
                id: "desktop",
                name: "Desktop",
                width: "",
              },
              {
                id: "tablet",
                name: "Tablet",
                width: "768px",
                widthMedia: "992px",
              },
              {
                id: "mobilePortrait",
                name: "Mobile portrait",
                width: "320px",
                widthMedia: "575px",
              },
            ],
          },
          pluginsOpts: {
            plugin: {
              // blocksBasicOpts: {
              //   blocks: ['column1', 'column2', 'column3', 'column3-7', 'text', 'link', 'image', 'video'],
              //   flexGrid: 1,
              // },
              blocks: [
                "link-block",
                "quote",
                "text-basic",
                "column1",
                "column2",
                "column3",
                "column3-7",
                "text",
                "link",
                "image",
                "video",
              ],
            },
          },
        });
        var myeditor = this.editor;
        // this.editor.setComponents(this.items.data)

        var pfx = this.editor.getConfig().stylePrefix;
        var modal = this.editor.Modal;
        var cmdm = this.editor.Commands;
        var codeViewer = this.editor.CodeManager.getViewer('CodeMirror').clone();
        var pnm = this.editor.Panels;
        var container = document.createElement('div');
        var btnEdit = document.createElement('button');

        codeViewer.set({
          codeName: 'htmlmixed',
          readOnly: 0,
          theme: 'hopscotch',
          autoBeautify: true,
          autoCloseTags: true,
          autoCloseBrackets: true,
          lineWrapping: true,
          styleActiveLine: true,
          smartIndent: true,
          indentWithTabs: true
        });

        btnEdit.innerHTML = 'Edit';
        btnEdit.className = pfx + 'btn-prim ' + pfx + 'btn-import';
        btnEdit.onclick = function () {
          var code = codeViewer.editor.getValue();
          myeditor.DomComponents.getWrapper().set('content', '');
          myeditor.setComponents(code.trim());
          modal.close();
        };

        cmdm.add('html-edit', {
          run: function (editor, sender) {
            sender && sender.set('active', 0);
            var viewer = codeViewer.editor;
            modal.setTitle('Edit code');
            if (!viewer) {
              var txtarea = document.createElement('textarea');
              container.appendChild(txtarea);
              container.appendChild(btnEdit);
              codeViewer.init(txtarea);
              viewer = codeViewer.editor;
            }
            var InnerHtml = myeditor.getHtml();
            var Css = myeditor.getCss();
            modal.setContent('');
            modal.setContent(container);
            codeViewer.setContent(InnerHtml + "<style>" + Css + '</style>');
            modal.open();
            viewer.refresh();
          }
        });

        pnm.addButton('options',
          [
            {
              id: 'edit',
              className: 'fa fa-edit',
              command: 'html-edit',
              attributes: {
                title: 'Edit'
              }
            }
          ]
        );

        if (this.$route.query.id !== undefined) {
          let token = localStorage.getItem("token")
          getSinglePage(token, this.$route.query.id).then((res) => {
            if (res.statusCode === 200) {
              this.items = res.data;
              if (res.data.template !== undefined) {
                var header = "<section id='page_main_header' style='pointer-events: none;'>" + res.data.template.header + "</section>";
                var footer = "<section id='page_main_footer' style='pointer-events: none;'>" + res.data.template.footer + "</section>";
                header = this.setHTML(header);
                var center_data = this.setHTML(res.data.data);
                footer = this.setHTML(footer);
                this.editor.setComponents(header + center_data + footer);
              } else {
                this.editor.setComponents(res.data.data);
              }
            }
          });
          var pnm = this.editor.Panels;
          pnm.addButton("options", [
            {
              id: "save-database",
              className: "fa fa-floppy-o",
              command: "save-database",
              attributes: { title: "Save to database" },
            },
          ]);

          var cmdm = this.editor.Commands;
          var pageId = this.$route.query.id;

          cmdm.add("save-database", {
            run: async function (em, sender) {
              sender.set("active", true);
            
              // Get the full HTML from the editor
              var fullHtml = myeditor.getHtml() + "<style>" + myeditor.getCss() + "</style>";
            
              // Parse the HTML content into a DOM structure
              var parser = new DOMParser();
              var doc = parser.parseFromString(fullHtml, "text/html");
            
              // Extract the style tag content
              var styleTags = Array.from(doc.querySelectorAll("style"));
              var styles = styleTags.map(style => style.outerHTML).join("");
            
              // Remove all style tags from the document
              styleTags.forEach(style => style.remove());
            
              // Remove the <footer> tag if it exists
              var footer = doc.querySelector("footer");
              if (footer) {
                footer.remove();
              }
            
              // Check for the <header> section by looking for the <title> tag within it
              var header = doc.querySelector("section");
              if (header && header.querySelector("title")) {
                header.remove();
              }
            
              // Wrap the cleaned body content in <body> tags
              var cleanedHtml = "<body>" + doc.body.innerHTML + "</body>";
              console.log(cleanedHtml);
              
            
              // Combine the style content and cleaned body content
              var finalHtml = styles + cleanedHtml;
            
              // Save the combined HTML to the pages table
              var data = { data: finalHtml, id: pageId };
            
              let token = localStorage.getItem("token");
              const { $toast } = useNuxtApp();
            
              await EditPage(token, data).then((res) => {
                if (res.statusCode === 200) {
                  navigateTo({ path: "/admin/page" });
                  $toast.success(res.message, { position: "top-right" });
                } else {
                  $toast.error(res.message, { position: "top-right" });
                }
              });
            },
          });
        } else {
          var pnm = this.editor.Panels;
          pnm.addButton("options", [
            {
              id: "save-database",
              className: "fa fa-floppy-o",
              command: "save-database",
              attributes: { title: "Save to database" },
            },
          ]);

          var cmdm = this.editor.Commands;
          var myeditor = this.editor;

          var pageName = this.$route.query.page_name;
          cmdm.add("save-database", {
            run: async function (em, sender) {
              sender.set("active", true); //get full HTML structure after design
              // var InnerHtml = this.frameEl.contentDocument.activeElement.innerHTML;
              var InnerHtml =
                myeditor.getHtml() + "<style>" + myeditor.getCss() + "</style>";
              //set post to save all HTML structure after design to DB

              var data = {
                data: InnerHtml,
                name: pageName,
                slug: pageName,
                status: 1,
              };
              let token = localStorage.getItem("token")
              await AddPage(token, data).then((res) => {
                if (res.id !== undefined) {
                  alert("Page added successfully.");
                }
                navigateTo({ path: "/admin/page" });
              });
            },
          });
        }
        // })
        //   }

      }
    },
    methods: {
      setHTML: function (html) {
        var original_html = html;
        var obj = $(html);

        var img = obj.find("img");
        for (var j = 0; j < img.length; j++) {
          var findimg = img[j].outerHTML;
          var url = $(img[j].outerHTML).attr('src');
          if (url && !url.startsWith(this.asset_url)) {
            $(img[j]).attr('src', this.asset_url + url);
            console.log(url);
          }
          var replaceimg = img[j].outerHTML;
          console.log("replaceimg->", replaceimg);
          original_html = original_html.replace(findimg,replaceimg);
        }
        
        var link = obj.find("link");
        for (var j = 0; j < link.length; j++) {
          var findlink = link[j].outerHTML;
          var url = $(link[j].outerHTML).attr('href');
          if (url.indexOf("http") > -1) {
            // keep as it is
          } else {
            $(link[j]).attr('href', this.asset_url + url);
          }
          var replacelink = link[j].outerHTML;
          original_html = original_html.replace(findlink,replacelink);
        }

        var script = obj.find("script");
        for (var i = 0; i < script.length; i++) {
          if ($(script[i].outerHTML).attr('src') == undefined || $(script[i].outerHTML).attr('src') == '') {
            
          } else {
            var findscript = script[i].outerHTML;
            var url = $(script[i].outerHTML).attr('src');
            if (url.indexOf("http") > -1) {
              // keep as it is
            } else {
              $(script[i]).attr('src', this.asset_url + url);
            }
            var replacescript = script[i].outerHTML;
            original_html = original_html.replace(findscript,replacescript);
          }
        }
        return original_html;
      },
    },
  };
</script>