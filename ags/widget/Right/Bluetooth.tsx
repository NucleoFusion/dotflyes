import { bind, execAsync, Variable } from "astal";

const bt_name = Variable("").poll(1000, [
  "bash",
  "-c",
  `bluetoothctl devices Connected | awk '{$1=$2=""; print $0}'`,
]);

export default function Bluetooth() {
  return (
    <box>
      <button
        cssClasses={["material"]}
        label={bind(bt_name).as((t) =>
          t === "" ? "bluetooth" : "bluetooth_connected",
        )}
        onClicked={async () => {
          try {
            await execAsync("bzmenu -l rofi");
          } catch (e) {
            console.log("WIFI: ", e);
          }
        }}
        tooltip_text={bind(bt_name)}
      />
    </box>
  );
}
