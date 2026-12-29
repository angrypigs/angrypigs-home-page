precision mediump float;

uniform float uTime;
varying vec2 vUv;

float random(vec2 seed) {
    vec3 hash = fract(seed.xyx * vec3(0.1031, 0.11369, 0.13787));
    hash += dot(hash, hash.yzx + 3.33);
    return fract((hash.x + hash.y) * hash.z);
}

void main() {
    // float phase = uTime * 0.2617994;
    // float center = 0.5 + 0.28 * sin(phase);
    // float falloff = smoothstep(0.52, 1.0, vUv.y);
    // float glow = (1.0 - smoothstep(0.0, 0.65, abs(vUv.x - center))) * falloff;
    // float bands = 0.9 + 0.1 * sin(vUv.y * 150.0 - phase * 4.0);
    // vec3 red = vec3(0.1, 0.1, 0.1);

    // float frame = floor(uTime * 12.0);
    // vec2 grainSeed = gl_FragCoord.xy + vec2(frame * 7.0, frame * 3.0);

    // gl_FragColor = vec4(red * glow * bands, 0.0);

}
