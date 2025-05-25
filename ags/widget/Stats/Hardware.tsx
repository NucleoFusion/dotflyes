import { Widget } from "astal/gtk4";
import { DrawingArea } from "./DrawingAread";

export default function Hardware() {
  return (
    <box cssClasses={["stats_app"]}>
      <box cssClasses={["cpu"]}></box>
    </box>
  );
}
