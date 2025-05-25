import { Gtk } from "astal/gtk4";
import Battery from "./Right/Battery";
import Power from "./Right/Power";
import Wifi from "./Right/Wifi";
import Bluetooth from "./Right/Bluetooth";
import Volume from "./Right/Volume";
import Time from "./Right/Time";

export default function Right() {
  return (
    <box cssName="right" halign={Gtk.Align.END} spacing={5}>
      <Volume />
      <Bluetooth />
      <Wifi />
      <Power />
      <Time />
      <Battery />
    </box>
  );
}
