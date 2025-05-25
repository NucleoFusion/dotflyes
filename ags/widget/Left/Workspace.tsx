import { bind, execAsync, Gio, Variable } from "astal";
import { Gtk } from "astal/gtk4";
import Apps from "gi://AstalApps";

import Hyprland from "gi://AstalHyprland"

const hyprland = Hyprland.get_default()

const workspaces = Variable(hyprland.get_workspaces())
const handleChanges = () => workspaces.set(hyprland.get_workspaces())

hyprland.connect("client-added", handleChanges)
hyprland.connect("client-removed", handleChanges)
hyprland.connect("client-moved", handleChanges)
hyprland.connect("workspace-added", handleChanges)
hyprland.connect("workspace-removed", handleChanges)
hyprland.connect("monitor-added", handleChanges)
hyprland.connect("monitor-removed", handleChanges)

export default function Workspaces() {
  return (
    <box orientation={0} cssClasses={["workspaces"]} spacing={5}>
      {bind(workspaces).as(t => {
        return t.sort((a, b) => a.id - b.id).map(ws => {
          const reveal = Variable(false)

          return <box onHoverEnter={() => reveal.set(true)} onHoverLeave={() => reveal.set(false)} halign={Gtk.Align.CENTER} >
            <button onClicked={() => execAsync(`hyprctl dispatch workspace ${ws.get_id()}`)} halign={Gtk.Align.CENTER} valign={Gtk.Align.CENTER} vexpand>
              <box halign={Gtk.Align.CENTER} >
                <label label={ws.get_id().toString()} halign={Gtk.Align.CENTER} />
                <revealer
                  reveal_child={bind(reveal)}
                  transitionType={Gtk.RevealerTransitionType.SLIDE_RIGHT}
                  cssClasses={["revealed_box"]}
                >
                  <box spacing={5}>
                    {ws.get_clients().map(wd => {
                      return <image iconName={getIcon(wd)} pixelSize={20} tooltipText={wd.get_title()} />
                    })}
                  </box>
                </revealer>
              </box>
            </button>
          </box >
        })
      })}
    </box >
  );
}

function getIcon(wd: Hyprland.Client) {
  if (wd.get_class().search("youtube_music") > 0) {
    return "youtube-music"
  }

  return wd.get_class() || "ghostty"
}
