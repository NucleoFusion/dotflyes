import { Gdk, Widget } from "astal/gtk4";
import { DrawingArea } from "./DrawingAread";
import Gsk from "gi://Gsk?version=4.0";

type LiveLineChartProps = {
  fetchValue: () => number;
  interval?: number; // milliseconds
  maxPoints?: number;
  color?: string; // hex color
};

function LiveLineChart({
  fetchValue,
  interval = 500,
  maxPoints = 100,
  color = "#00bfff",
}: LiveLineChartProps) {
  const values: number[] = [];

  return Widget.DrawingArea({
    hexpand: true,
    vexpand: true,

    setup: (area) => {
      area.poll(interval, () => {
        values.push(fetchValue());
        if (values.length > maxPoints) values.shift();
        area.queue_draw();
      });

      area.connect("snapshot", (area, snapshot) => {
        const width = area.get_allocated_width();
        const height = area.get_allocated_height();

        if (values.length < 2) return;

        // Create a Cairo context from the snapshot
        const cr = Gdk.CairoContext.create(snapshot, width, height);

        const padding = 10;
        const maxVal = Math.max(...values);
        const minVal = Math.min(...values);
        const stepX = (width - 2 * padding) / (values.length - 1);
        const scaleY = (height - 2 * padding) / (maxVal - minVal || 1);

        const toX = (i: number) => padding + i * stepX;
        const toY = (v: number) => height - padding - (v - minVal) * scaleY;

        cr.setSourceRGBA(...hexToRGBA(color));
        cr.setLineWidth(2);

        cr.moveTo(toX(0), toY(values[0]));
        for (let i = 1; i < values.length; i++) {
          cr.lineTo(toX(i), toY(values[i]));
        }

        cr.stroke();
      });
    },
  });
}
