import { Image } from "astal/gtk4/widget";
import Workspaces from "./Left/Workspace";
import Systray from "./Left/Systray";
import { Gtk } from "astal/gtk4";

export default function Left() {
  return (
    <box spacing={15}>
      <Image
        file="/home/nucleofusion/.config/ags/icons/arch.svg"
        iconSize={Gtk.IconSize.LARGE}
      ></Image>
      <Workspaces />
      <Systray />
    </box>
  );
}
