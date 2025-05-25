import { bind, execAsync, Variable } from "astal";

const volume = Variable("").poll(1000, ["bash", "-c", "wpctl get-volume @DEFAULT_AUDIO_SINK@ | awk '{print $2,$3}'"])

export default function Volume() {
  return (
    <box>
      <button tooltipText={bind(volume).as(t => `${parseInt(t) * 100}%`)} onClicked={() => execAsync("wpctl set-mute @DEFAULT_AUDIO_SINK@ toggle").catch(e => console.log(`Error Muting: ${e}`))}>
        <label
          cssClasses={["material"]}
          label={bind(volume).as((s) => {
            const det = s.split(" ")

            if (det.length === 2) {
              return "volume_off"
            }

            const t = parseFloat(det[0]) * 100

            if (t > 70) {
              return "volume_up";
            } else if (t > 40) {
              return "volume_down";
            } else if (t > 0) {
              return "volume_mute";
            } else {
              return "volume_off";
            }
          })}
        />
      </button>
    </box >
  );
}
