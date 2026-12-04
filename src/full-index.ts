import type { App, Plugin } from "vue";
import VueLottiePlayerComponent from "./components/VLottiePlayerFull.vue";
import type { VueLottiePlayerProps as BasePlayerProps } from "./types.js";

const VueLottiePlayerPlugin: Plugin = {
  install(app: App) {
    app.component("VueLottiePlayer", VueLottiePlayerComponent);
  }
};

const VueLottiePlayer = VueLottiePlayerComponent;

export type VueLottiePlayerProps = BasePlayerProps & { runExpressions?: boolean };
export { VueLottiePlayer, VueLottiePlayerPlugin };
export type {
  LottieDataSource,
  LottieSource,
  LottieUrlSource,
  VueLottiePlayerInstance
} from "./types.js";
