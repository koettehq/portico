/**
 * What lies beyond a door. A world is a GLSL function:
 *
 *   vec3 world(vec2 q, float time, float travel, float warp)
 *
 * `q` is the point on screen, centred on the door, y down; 1 is about the
 * short side of the window. `time` is in seconds. `travel` grows as we move
 * forward, slowly at rest and fast in flight. `warp` goes from 0 to 1 at full
 * speed. The helpers in PRELUDE are there to use.
 */
export declare const PRELUDE = "\nfloat hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }\nfloat noise(vec2 p) {\n  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);\n  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);\n}\nfloat fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 11.7; a *= 0.5; } return v; }\nmat2 turn(float a) { return mat2(cos(a), -sin(a), sin(a), cos(a)); }\n";
export declare const worlds: Record<string, string>;
