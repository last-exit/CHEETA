/** Development only, at /lab/in-gun and so on: the real pages seen between the homepage's painted borders. */
import { useRef } from "react";
import AlbumFrame from "@/components/AlbumFrame";
import "./Frame.css";

/** Preview only: a real page of the site, untouched, seen inside the house pattern. */
export const FRAMED: Record<string, string> = {
  gun: "/collection/barrel", masquerade: "/collection/masquerade", retail: "/retail",
  philosophy: "/philosophy", founder: "/founder", hayrat: "/hayrat", contact: "/contact",
};
export function Framed({ page }: { page: string }) {
  const view = useRef<HTMLIFrameElement>(null);
  const dress = () => {
    const doc = view.current?.contentDocument;
    if (!doc) return;
    const style = doc.createElement("style");
    // The shop's own side margins step back: the frame already carries them.
    style.textContent = "html{scrollbar-width:none}.retail-leaf,.album-page{--album-margin:0px}.album-page::before,.album-page::after{display:none!important}";
    doc.head.append(style);
  };
  return (
    <main className="lab lab-framed album-framed" data-night={page === "masquerade" || undefined}>
      <AlbumFrame />
      <iframe ref={view} src={FRAMED[page]} title={`${page}, inside the house pattern`} onLoad={dress} />
    </main>
  );
}
