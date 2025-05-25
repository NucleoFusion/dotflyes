import { bind, Variable } from "astal";
import { App, Astal, Gdk, Gtk } from "astal/gtk4";
import { Image } from "astal/gtk4/widget";
import Mpris from "gi://AstalMpris";

const yt = Mpris.Player.new("YoutubeMusic");

const posn = Variable(yt.get_position());
const status = Variable(yt.get_playback_status());
const title = Variable(yt.get_title());
const length = Variable(yt.get_length());
const art = Variable(yt.get_cover_art());
const album = Variable(yt.get_album());
const artist = Variable(yt.get_artist());

yt.connect("notify::title", () => title.set(yt.get_title()));
yt.connect("notify::artist", () => artist.set(yt.get_artist()));
yt.connect("notify::album", () => album.set(yt.get_album()));
yt.connect("notify::title", () => title.set(yt.get_title()));
yt.connect("notify::position", () => {
  posn.set(yt.get_position());
});
yt.connect("notify::playback-status", () =>
  status.set(yt.get_playback_status()),
);
yt.connect("notify::cover-art", () => art.set(yt.get_cover_art()));

export default function MusicMenu(gdkmonitor: Gdk.Monitor) {
  const { TOP } = Astal.WindowAnchor;

  return (
    <window
      visible={false}
      name="MusicMenu"
      cssClasses={["music_menu"]}
      gdkmonitor={gdkmonitor}
      anchor={TOP}
      application={App}
      layer={Astal.Layer.OVERLAY}
      hexpand
      vexpand
    >
      <box
        hexpand
        vexpand
        halign={Gtk.Align.CENTER}
        orientation={0}
        spacing={30}
      >
        <box halign={Gtk.Align.CENTER} vexpand valign={Gtk.Align.CENTER}>
          <Image
            cssClasses={["music_menu_art"]}
            file={bind(art)}
            pixelSize={70}
            overflow={Gtk.Overflow.HIDDEN}
            halign={Gtk.Align.CENTER}
          />
        </box>
        <box
          cssClasses={["menu_headers"]}
          orientation={1}
          halign={Gtk.Align.CENTER}
          hexpand
          spacing={10}
        >
          <label label={bind(title).as(t => t || "Music")} halign={Gtk.Align.CENTER} />
          <box
            orientation={0}
            cssClasses={["music_details"]}
            halign={Gtk.Align.CENTER}
          >
            <label label={bind(artist).as(t => t ? t : "Uknown")} halign={Gtk.Align.CENTER} />
          </box>
          <box cssClasses={["music_button"]} hexpand spacing={10}>
            <button
              cssClasses={["music_menu_button"]}
              onClicked={() => yt.previous()}
              halign={Gtk.Align.CENTER}
              hexpand
            >
              <label
                cssClasses={["material"]}
                label="skip_previous"
                hexpand
                halign={Gtk.Align.CENTER}
              />
            </button>
            <button
              onClicked={() => yt.play_pause()}
              hexpand
              halign={Gtk.Align.CENTER}
            >
              <label
                hexpand
                halign={Gtk.Align.CENTER}
                cssClasses={["material", "music_button"]}
                label={bind(status).as((t) =>
                  t === Mpris.PlaybackStatus.PLAYING ? "pause" : "play_arrow",
                )}
              />
            </button>
            <button
              onClicked={() => yt.next()}
              halign={Gtk.Align.CENTER}
              hexpand
            >
              <label cssClasses={["material"]} label="skip_next" />
            </button>
          </box>
        </box>
        {/* <box cssClasses={["menu_slider"]}> */}
        {/* <slider */}
        {/*   widthRequest={350} */}
        {/*   min={0} */}
        {/*   max={bind(length)} */}
        {/*   step={1} */}
        {/*   value={bind(posn)} */}
        {/* /> */}
        {/* </box> */}
      </box>
    </window>
  );
}
