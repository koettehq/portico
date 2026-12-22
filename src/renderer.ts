import type { Box, Corners } from "./camera";
import { PRELUDE, worlds } from "./worlds";

const VERTEX = "attribute vec2 position; void main() { gl_Position = vec4(position, 0.0, 1.0); }";
const FRAME = `
uniform vec2 size, centre;
uniform float ratio, unit, uTime, uTravel, uWarp, side;
uniform vec4 box, corner;

float bend(vec2 c, float r) { return c.x > 0.0 && c.y > 0.0 ? length(c) - r : -1e4; }
float shape(vec2 p) {
  p -= box.xy;
  vec2 e = box.zw - p;
  float d = max(max(-p.x, -e.x), max(-p.y, -e.y));
  d = max(d, max(bend(corner.x - p, corner.x), bend(corner.y - vec2(e.x, p.y), corner.y)));
  return max(d, max(bend(corner.z - e, corner.z), bend(corner.w - vec2(p.x, e.y), corner.w)));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, size.y * ratio - gl_FragCoord.y) / ratio;
  // side: 1 shows the world inside the box, -1 outside it, 0 everywhere.
  float d = side == 0.0 ? -1e4 : shape(p) * side;
  float a = smoothstep(0.6, -0.6, d);
  vec3 color = a > 0.0 ? world((p - centre) / unit, uTime, uTravel, uWarp) : vec3(0.0);
  // Leaving, the edge of the opening catches the light of the page behind it.
  if (side < 0.0) color += (vec3(0.45) + color) * exp(d / (4.0 + 0.045 * unit)) * 0.75;
  gl_FragColor = vec4(clamp(color, 0.0, 1.0) * a, a);
}`;

export type Frame = {
  width: number; height: number; ratio: number;
  /** The point of the world we look at, in the same pixels as the frame. */
  centre: [number, number]; unit: number;
  time: number; travel: number; warp: number;
  side: 1 | -1 | 0; box?: Box; corners?: Corners;
};

type Program = { program: WebGLProgram; at: Record<string, WebGLUniformLocation | null> };
const UNIFORMS = ["size", "centre", "ratio", "unit", "uTime", "uTravel", "uWarp", "side", "box", "corner"];

/** One canvas draws every world. Doors copy from it; in flight it covers the screen itself. */
export class Renderer {
  readonly canvas = document.createElement("canvas");
  private gl: WebGLRenderingContext | null;
  private programs = new Map<string, Program | null>();

  constructor() {
    this.gl = this.canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "high-performance" });
    this.canvas.addEventListener("webglcontextlost", event => event.preventDefault());
    this.canvas.addEventListener("webglcontextrestored", () => { this.programs.clear(); this.prepare(); });
    this.prepare();
  }

  get ready() { return !!this.gl && !this.gl.isContextLost(); }

  private prepare() {
    const gl = this.gl;
    if (!gl) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  }

  /** `world` is a name from the list or the source of a world() function. */
  private use(world: string): Program | null {
    const gl = this.gl!;
    const known = this.programs.get(world);
    if (known !== undefined) return known;
    const program = gl.createProgram()!;
    const body = worlds[world] ?? (world.includes("world(") ? world : worlds.stars);
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, `precision highp float;${PRELUDE}${body}${FRAME}`]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) console.error(`Portico: this world does not compile.\n${gl.getShaderInfoLog(shader)}`);
      gl.attachShader(program, shader);
    }
    gl.bindAttribLocation(program, 0, "position");
    gl.linkProgram(program);
    const works = gl.getProgramParameter(program, gl.LINK_STATUS);
    const made = works ? { program, at: Object.fromEntries(UNIFORMS.map(name => [name, gl.getUniformLocation(program, name)])) } : null;
    this.programs.set(world, made);
    return made;
  }

  draw(world: string, f: Frame) {
    const gl = this.gl;
    if (!gl || gl.isContextLost()) return false;
    const made = this.use(world) ?? this.use("stars");
    if (!made) return false;
    const w = Math.max(1, Math.round(f.width * f.ratio)), h = Math.max(1, Math.round(f.height * f.ratio));
    if (this.canvas.width !== w) this.canvas.width = w;
    if (this.canvas.height !== h) this.canvas.height = h;
    gl.viewport(0, 0, w, h);
    gl.useProgram(made.program);
    const { at } = made, box = f.box ?? { x: 0, y: 0, w: f.width, h: f.height };
    gl.uniform2f(at.size, f.width, h / f.ratio);
    gl.uniform2f(at.centre, ...f.centre);
    gl.uniform1f(at.ratio, f.ratio);
    gl.uniform1f(at.unit, f.unit);
    gl.uniform1f(at.uTime, f.time);
    gl.uniform1f(at.uTravel, f.travel);
    gl.uniform1f(at.uWarp, f.warp);
    gl.uniform1f(at.side, f.side);
    gl.uniform4f(at.box, box.x, box.y, box.w, box.h);
    gl.uniform4f(at.corner, ...(f.corners ?? [0, 0, 0, 0]));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    return true;
  }
}
