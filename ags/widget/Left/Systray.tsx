import { bind, Variable } from "astal";
import { Gtk } from "astal/gtk4";
import { Image } from "astal/gtk4/widget";
import Tray from "gi://AstalTray";

const tray = Tray.get_default();

const items = Variable<Tray.TrayItem[]>([]);

const handleChanges = () => {
  items.set(tray.get_items());
};

handleChanges();

tray.connect("item-added", handleChanges);
tray.connect("item-removed", handleChanges);

export default function Systray() {
  return (
    <box cssName="tray_cont" spacing={10}>
      {bind(items).as((t) => {
        return t.map((e) => {
          return (
            <button cssName="tray_item" onClicked={() => e.activate(100, 100)} tooltipText={e.get_tooltip_markup()}>
              <Image cssName="tray_icon" gicon={e.get_gicon()} pixelSize={23} />
            </button>
          );
        });
      })}
    </box>
  );
}
