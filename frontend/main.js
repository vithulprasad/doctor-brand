// main.js
import { createApp } from "vue";
import App from "./App.vue";
import { router } from "./router";
import PrimeVue from "primevue/config";
import ToastService from "primevue/toastservice";
import DialogService from "primevue/dialogservice";
import ConfirmationService from "primevue/confirmationservice";
import Quill from "quill";
import ImageDrop from "quill-image-drop-module";
import ImagePaste from "./ImagePasteClass";
import ImageResize from "./ResizeImage/ImageResize";

// Import PrimeVue styles
import "primeflex/primeflex.css";
import "primevue/resources/themes/lara-light-green/theme.css";
import "primevue/resources/primevue.min.css";
import "primeicons/primeicons.css";
import "./style.css";
import "~assets/styles/flags.css";

// Import PrimeVue components and directives
import AutoComplete from "primevue/autocomplete";
import Accordion from "primevue/accordion";
import AccordionTab from "primevue/accordiontab";
import Button from "primevue/button";
import Calendar from "primevue/calendar";
import Card from "primevue/card";
import Checkbox from "primevue/checkbox";
import Chips from "primevue/chips";
import ColorPicker from "primevue/colorpicker";
import DataTable from "primevue/datatable";
import Dialog from "primevue/dialog";
import Dropdown from "primevue/dropdown";
import InputText from "primevue/inputtext";
import Message from "primevue/message";
import Panel from "primevue/panel";
import Password from "primevue/password";
import RadioButton from "primevue/radiobutton";
import SelectButton from "primevue/selectbutton";
import Sidebar from "primevue/sidebar";
import Slider from "primevue/slider";
import SplitButton from "primevue/splitbutton";
import Toast from "primevue/toast";
import Toolbar from "primevue/toolbar";
import Tooltip from "primevue/tooltip";
import BadgeDirective from "primevue/badgedirective";
import Ripple from "primevue/ripple";

// Initialize Quill modules
Quill.register("modules/imageDrop", ImageDrop);
Quill.register("modules/imagePaste", ImagePaste);
Quill.register("modules/imageResize", ImageResize);

const app = createApp(App);

// Set up PrimeVue and other plugins
app.use(PrimeVue, { ripple: true });
app.use(ToastService);
app.use(DialogService);
app.use(ConfirmationService);
app.use(router);

// Register directives
app.directive("tooltip", Tooltip);
app.directive("badge", BadgeDirective);
app.directive("ripple", Ripple);

// Register PrimeVue components
app.component("AutoComplete", AutoComplete);
app.component("Accordion", Accordion);
app.component("AccordionTab", AccordionTab);
app.component("Button", Button);
app.component("Calendar", Calendar);
app.component("Card", Card);
app.component("Checkbox", Checkbox);
app.component("Chips", Chips);
app.component("ColorPicker", ColorPicker);
app.component("DataTable", DataTable);
app.component("Dialog", Dialog);
app.component("Dropdown", Dropdown);
app.component("InputText", InputText);
app.component("Message", Message);
app.component("Panel", Panel);
app.component("Password", Password);
app.component("RadioButton", RadioButton);
app.component("SelectButton", SelectButton);
app.component("Sidebar", Sidebar);
app.component("Slider", Slider);
app.component("SplitButton", SplitButton);
app.component("Toast", Toast);
app.component("Toolbar", Toolbar);

// Mount the app to #app element
app.mount("#app");
