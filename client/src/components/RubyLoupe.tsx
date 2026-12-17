import { useRef, type CSSProperties, type PointerEvent } from "react";
import "./RubyLoupe.css";

/**
 * A campaign photograph you can look at through Maharajah: over the picture
 * the pointer carries an octagonal ruby lens in a gold rim, which magnifies
 * and tints what is under it. The native cursor stays visible. On touch the
 * picture is simply a picture.
 */
export default function RubyLoupe({
  src,
  alt,
  className = "",
  focus = "50% 50%",
  zoom = 1.9,
  loading = "lazy",
}: {
  src: string;
  alt: string;
  className?: string;
  focus?: string;
  zoom?: number;
  loading?: "lazy" | "eager";
}) {
  const box = useRef<HTMLDivElement>(null);

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const host = box.current;
    const img = host?.querySelector("img");
    if (!host || !img) return;
    const r = host.getBoundingClientRect();
    const x = event.clientX - r.left;
    const y = event.clientY - r.top;
    // Where the photo actually sits inside the box (object-fit: cover).
    const scale = Math.max(r.width / img.naturalWidth, r.height / img.naturalHeight);
    const w = img.naturalWidth * scale;
    const h = img.naturalHeight * scale;
    const [fx, fy] = focus.split(" ").map(v => parseFloat(v) / 100);
    const ox = (r.width - w) * fx;
    const oy = (r.height - h) * fy;
    host.style.setProperty("--lx", `${x}px`);
    host.style.setProperty("--ly", `${y}px`);
    host.style.setProperty("--bw", `${w * zoom}px`);
    host.style.setProperty("--bh", `${h * zoom}px`);
    host.style.setProperty("--bx", `${-(x - ox) * zoom + 0}px`);
    host.style.setProperty("--by", `${-(y - oy) * zoom + 0}px`);
    host.dataset.loupe = "on";
  };
  const leave = () => {
    if (box.current) box.current.dataset.loupe = "off";
  };

  return (
    <div
      ref={box}
      className={`ruby-loupe ${className}`.trim()}
      onPointerMove={move}
      onPointerLeave={leave}
      style={{ "--focus": focus, "--loupe-src": `url("${src}")` } as CSSProperties}
    >
      <img src={src} alt={alt} loading={loading} decoding="async" />
      <span className="ruby-loupe-lens" aria-hidden="true">
        <span className="ruby-loupe-glass" />
        <svg viewBox="0 0 100 100" focusable="false">
          <polygon points="29.3,1 70.7,1 99,29.3 99,70.7 70.7,99 29.3,99 1,70.7 1,29.3" />
          <polygon className="ruby-loupe-inner" points="30.7,5 69.3,5 95,30.7 95,69.3 69.3,95 30.7,95 5,69.3 5,30.7" />
        </svg>
      </span>
    </div>
  );
}
