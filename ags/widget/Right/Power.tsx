import { execAsync } from "astal";

export default function Power() {
  return (
    <box>
      <button
        onClicked={() => {
          execAsync("/home/nucleofusion/.config/ags/scripts/power.sh").catch(
            (e) => console.log(`Error in rofi power: ${e}`),
          );
        }}
        cssClasses={["material"]}
      >
        <label label="power_settings_new" />
      </button>
    </box>
  );
}
