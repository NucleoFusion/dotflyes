import { bind, execAsync, Variable } from "astal";

const name = Variable("").poll(1000, [
  "sh",
  "-c",
  "nmcli -t -f active,ssid dev wifi | grep '^yes' | cut -d: -f2",
]);
const strength = Variable("").poll(1000, [
  "sh",
  "-c",
  "nmcli -t -f active,ssid,signal dev wifi | grep '^yes' | cut -d: -f3",
]);

export default function Wifi() {
  return (
    <box>
      <button
        onClicked={async () => {
          try {
            await execAsync("iwmenu -l rofi");
          } catch (e) {
            console.log("WIFI: ", e);
          }
        }}
        cssClasses={["material"]}
        tooltip_text={bind(name).as((t) => (t ? t : "Not Connected"))}
        label={bind(strength).as((s: string): string => {
          const st = parseInt(s);
          if (!name.get()) {
            return "signal_wifi_off";
          }

          if (st > 75) {
            return "network_wifi_4_bar";
          } else if (st > 50) {
            return "network_wifi_3_bar";
          } else if (st > 25) {
            return "network_wifi_2_bar";
          } else {
            return "signal_wifi_bad";
          }
        })}
      />
    </box>
  );
}
