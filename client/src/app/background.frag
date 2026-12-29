precision mediump float;

uniform float uTime;
varying vec2 vUv;

void main() {
    float phase = uTime * 0.2617994;
    float center = 0.5 + 0.28 * sin(phase);
    float falloff = smoothstep(0.52, 1.0, vUv.y);
    float glow = (1.0 - smoothstep(0.0, 0.65, abs(vUv.x - center))) * falloff;
    float bands = 0.9 + 0.1 * sin(vUv.y * 150.0 - phase * 4.0);
    vec3 red = vec3(0.1, 0.1, 0.1);

    gl_FragColor = vec4(red * glow * bands, 1.0);
}
