import { bind, Variable } from "astal"

const time = Variable("").poll(5000, ["bash", "-c", "date +'%I:%M'"])

export default function Time() {
  return (<box cssClasses={["time"]}>
    <label label={bind(time)} />
  </box>)
}
