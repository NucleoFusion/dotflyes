import { bind, Variable } from "astal";
import { Gtk } from "astal/gtk4";

const percent = Variable("").poll(1000, [
  "sh",
  "-c",
  "upower -i /org/freedesktop/UPower/devices/battery_BAT1 | grep -E 'percentage' | awk '{print $2}'",
]);
const status = Variable("").poll(1000, [
  "sh",
  "-c",
  "upower -i /org/freedesktop/UPower/devices/battery_BAT1 | grep -E 'state' | awk '{print $2}'",
]);

export default function Battery() {
  return (
    <box spacing={1} valign={Gtk.Align.CENTER}>
      <label
        cssClasses={["material"]}
        label={bind(status).as((e: string): string => {
          if (e === "fully_charged") {
            return "battery_charging_full";
          }

          const p = parseInt(percent.get().slice(0, -1));

          if (p >= 90) {
            return "battery_6_bar";
          } else if (p >= 80) {
            return "battery_5_bar";
          } else if (p >= 60) {
            return "battery_4_bar";
          } else if (p >= 40) {
            return "battery_3_bar";
          } else if (p >= 20) {
            return "battery_2_bar";
          } else {
            return "battery_alert";
          }
        })}
      />
      <label valign={Gtk.Align.CENTER} marginTop={2} label={bind(percent)} />
    </box>
  );
}
