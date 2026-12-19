import { createApp } from "vue";
import App from "./App.vue";
import "./style.css";
import router from "./router/index.ts";
import { createPinia } from "pinia";
import { VueQueryPlugin } from "@tanstack/vue-query";
import { queryClient } from "./lib/queryClient";

async function enableMocking() {
  if (import.meta.env.VITE_USE_MOCKS !== "true") return;
  const { worker } = await import("./mocks/browser");
  return worker.start({ onUnhandledFrame: "bypass" });
}

enableMocking().then(() => {
  const app = createApp(App);

  app
    .use(createPinia())
    .use(router)
    .use(VueQueryPlugin, { queryClient })
    .mount("#app");
});
