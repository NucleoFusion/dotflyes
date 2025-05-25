import { App } from "astal/gtk4";
import style from "./style.scss";
import Bar from "./widget/Bar";
import MusicMenu from "./widget/MusicMenu";

App.start({
  css: style,
  main() {
    Bar(App.get_monitors()[0]);
    MusicMenu(App.get_monitors()[0]);
    // Stats(App.get_monitors()[0]);
  },
});
