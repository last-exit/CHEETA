import "./AlbumFrame.css";

/**
 * The house pattern: a flowered album margin and a gold border down each side. They stand still
 * while the page passes between them. Goes straight inside an element with the class `album-framed`.
 */
export default function AlbumFrame() {
  return (
    <div className="album-frame" aria-hidden="true">
      <i /><i /><b />
    </div>
  );
}
