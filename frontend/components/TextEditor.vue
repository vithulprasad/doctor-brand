<template>
  <div>
    <div id="editor"></div>
  </div>
</template>

<script setup>
import { ref, defineProps, onMounted } from "vue";
import "quill/dist/quill.snow.css";
let quill = ref("");
const props = defineProps(["content"]);
onMounted(async () => {
  if (process.client) {
    const Quill = (await import("quill")).default;
    const Clipboard = Quill.import("modules/clipboard");
    const Delta = Quill.import("delta");
    quill.value = new Quill("#editor", {
      theme: "snow",

      readOnly: false,
      modules: {
        toolbar: {
          container: [
            [{ font: [] }],
            [{ header: [1, 2, 3, 4, 5, 6, false] }],
            ["bold", "italic", "underline", "strike", "link"],
            [{ list: "ordered" }, { list: "bullet" }],
            [{ indent: "-1" }, { indent: "+1" }],
            [{ direction: "rtl" }],
            ["image", "video"],
            [{ background: ["blue", "yellow", "red", "green", "orange"] }],
            [{ color: ["blue", "yellow", "red", "green", "orange"] }],
            ["blockquote", "code-block"],
            ["clean"],
          ],
        },
      },
    });
    if (props.content) {
      quill.value.clipboard.dangerouslyPasteHTML(props.content);
    }
    document.getElementById("editor").addEventListener("paste", (event) => {
      const clipboardData = event.clipboardData || window.clipboardData;
      const pastedData = clipboardData.getData("text/html");
      const delta = quill.value.clipboard.convert(pastedData);
    });

    quill.value.root.addEventListener("blur", handleBlur);
  }
});

function handleBlur() {
  if (quill.value) {
    const content = quill.value.root.innerHTML;
    localStorage.setItem("content", content);
  }
}
</script>

<style>
#editor {
  height: 300px;
}
</style>
