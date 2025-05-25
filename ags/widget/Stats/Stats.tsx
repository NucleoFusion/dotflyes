import { App, Astal, Gdk, Gtk } from "astal/gtk4";
import OS from "./OS";
import Disk from "./Disk";
import Hardware from "./Hardware";

export default function Stats(gdkmonitor: Gdk.Monitor) {
  return (
    <window
      visible
      cssClasses={["stats"]}
      // layer={Astal.Layer.BOTTOM}
      gdkmonitor={gdkmonitor}
      anchor={Astal.WindowAnchor.RIGHT | Astal.WindowAnchor.BOTTOM}
      application={App}
    >
      <box orientation={1} spacing={10} hexpand vexpand>
        <Hardware />
        <OS />
        <Disk />
      </box>
    </window>
  );
}
