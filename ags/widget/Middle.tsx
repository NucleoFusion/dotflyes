import { bind, Variable } from "astal";
import { App, Gtk } from "astal/gtk4";
import { Image } from "astal/gtk4/widget";
import Mpris from "gi://AstalMpris";

const yt = Mpris.Player.new("YoutubeMusic");

const available = Variable(yt.get_available());
const title = Variable(yt.get_title());
const art = Variable(yt.get_cover_art());

yt.connect("notify::title", () => title.set(yt.get_title()));
yt.connect("notify::cover-art", () => art.set(yt.get_cover_art()));
yt.connect("notify::available", () => {
  available.set(yt.get_available());
  setTimeout(() => {
    title.set(yt.get_title());
    art.set(yt.get_cover_art());
  }, 5000);
});

const date = Variable("").poll(1000, ["date", "+'%d %b %Y'"]);

export default function Middle() {
  return (
    <box>
      {bind(available).as((t) =>
        t ? (
          Music()
        ) : (
          <label
            cssClasses={["date_label"]}
            label={bind(date).as((t) => t.slice(1, t.length - 1))}
          />
        ),
      )}
    </box>
  );
}

function Music() {
  return (
    <button
      cssClasses={["music_widget"]}
      onClicked={() => App.toggle_window("MusicMenu")}
    >
      <box spacing={10}>
        <Image
          overflow={Gtk.Overflow.HIDDEN}
          cssClasses={["cover_image"]}
          file={bind(art)}
          pixelSize={20}
        />
        <label
          label={bind(title).as((t) =>
            t.length > 33 ? t.slice(0, 30) + "..." : t,
          )}
        />
      </box>
    </button>
  );
}
