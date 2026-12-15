export const contourVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const contourFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform vec2 uResolution;

  varying vec2 vUv;

  float field(vec2 p, float t) {
    float v = 0.0;
    v += sin(p.x * 2.4 + t * 0.18) * cos(p.y * 2.1 - t * 0.14);
    v += 0.55 * sin(p.x * 4.2 - p.y * 3.1 + t * 0.11);
    v += 0.35 * cos(length(p * 1.9) * 3.0 - t * 0.22);
    return v;
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 p = (vUv - 0.5) * aspect;
    vec2 ptr = uPointer * 0.5 * aspect;

    // Gentle radial swell around the cursor
    float dPtr = length(p - ptr);
    float swell = exp(-dPtr * dPtr * 3.6) * 0.55;

    float f = field(p * 1.35, uTime) + swell;

    // Anti-aliased iso-contour lines via fract + fwidth
    float bands = f * 5.2;
    float frac = abs(fract(bands - 0.5) - 0.5);
    float fw = max(fwidth(bands), 0.001);
    float line = 1.0 - smoothstep(0.0, fw * 1.35, frac);

    // Major contour every 4th band
    float majorBands = f * 1.3;
    float majorFrac = abs(fract(majorBands - 0.5) - 0.5);
    float majorFw = max(fwidth(majorBands), 0.001);
    float majorLine = 1.0 - smoothstep(0.0, majorFw * 1.4, majorFrac);

    // Vignette so edges sink cleanly into obsidian ground
    float vig = 1.0 - smoothstep(0.35, 1.15, length((vUv - 0.5) * vec2(1.15, 1.05)));

    vec3 ground = vec3(0.035, 0.043, 0.055);     // #090b0e
    vec3 steelLine = vec3(0.14, 0.18, 0.24);     // subtle technical slate
    vec3 copperLine = vec3(0.784, 0.490, 0.294); // #c87d4b machined copper

    vec3 col = ground;
    col = mix(col, steelLine, line * 0.36 * vig);
    col = mix(col, copperLine, majorLine * (0.14 + swell * 0.45) * vig);

    gl_FragColor = vec4(col, 1.0);
  }
`;
