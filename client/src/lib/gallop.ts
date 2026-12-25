/**
 * Makes a painted animal gallop: its own picture, bent a little at the legs, the back and the tail.
 * Lengths are in the picture's pixels, places in shares of it.
 */
export type Gait = {
  /** Where the legs begin, as a share of the height. */
  belly: number;
  /** Between the hind legs and the forelegs, as shares of the width. */
  split: [number, number];
  /** How far the feet open out, and how far they gather in. */
  reach: number;
  gather: number;
  /** How far the back flexes. */
  back: number;
  /** How much of the width the tail (or the trailing legs) takes, and how far it swings. */
  tail: number;
  whip: number;
};
export type Gallop = { canvas: HTMLCanvasElement; draw: (phase: number, effort: number) => void; dispose: () => void };

const VERTEX = `attribute vec2 a; varying vec2 p; uniform vec2 size;
void main() { p = vec2(a.x, 1.0 - a.y) * size; gl_Position = vec4(a * 2.0 - 1.0, 0.0, 1.0); }`;
const FRAGMENT = `precision highp float;
varying vec2 p; uniform vec2 art; uniform float room; uniform float phase; uniform float effort;
uniform vec4 legs; uniform vec4 bend; uniform sampler2D picture;
void main() {
  vec2 q = p - room;
  vec2 s = q / art;
  // legs: x belly, y reach, z gather; bend: x and y the split, z back, w tail width
  float open = sin(phase);
  float swing = open > 0.0 ? -open * legs.y : -open * legs.z;
  float low = clamp((s.y - legs.x) / (1.0 - legs.x), 0.0, 1.2);
  low = low * low * (1.6 - 0.6 * low);
  float hind = 1.0 - 2.0 * smoothstep(bend.x, bend.y, s.x);
  float middle = 1.0 - pow(2.0 * clamp(s.x, 0.0, 1.0) - 1.0, 2.0);
  float end = 1.0 - clamp(s.x / bend.w, 0.0, 1.0);
  vec2 moved = vec2(hind * swing * low, bend.z * open * middle + legs.w * sin(phase - 1.1) * end * end);
  vec2 from = (q - moved * effort) / art;
  vec4 c = texture2D(picture, from);
  vec2 inside = step(vec2(0.0), from) * step(from, vec2(1.0));
  gl_FragColor = c * inside.x * inside.y;
}`;

export function createGallop(canvas: HTMLCanvasElement, img: HTMLImageElement, room: number, gait: Gait): Gallop | null {
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  canvas.width = w + 2 * room;
  canvas.height = h + 2 * room;
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, preserveDrawingBuffer: true });
  if (!gl) {
    // No bending without WebGL, but the animal still runs.
    const plain = canvas.getContext("2d");
    if (!plain) return null;
    plain.drawImage(img, room, room);
    return { canvas, draw: () => {}, dispose: () => {} };
  }
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  const corners = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, corners);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  const at = (name: string) => gl.getUniformLocation(program, name);
  gl.uniform2f(at("size"), canvas.width, canvas.height);
  gl.uniform2f(at("art"), w, h);
  gl.uniform1f(at("room"), room);
  gl.uniform4f(at("legs"), gait.belly, gait.reach, gait.gather, gait.whip);
  gl.uniform4f(at("bend"), gait.split[0], gait.split[1], gait.back, gait.tail);
  const phaseAt = at("phase");
  const effortAt = at("effort");
  gl.viewport(0, 0, canvas.width, canvas.height);
  return {
    canvas,
    draw(phase, effort) {
      gl.uniform1f(phaseAt, phase);
      gl.uniform1f(effortAt, effort);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    dispose() {
      gl.deleteTexture(texture);
      gl.deleteBuffer(corners);
      gl.deleteProgram(program);
    },
  };
}
