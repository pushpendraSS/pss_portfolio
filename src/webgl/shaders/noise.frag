#define PI 3.1415926538

#define LINE_SIZE 288.0
#define LINE_STRENGTH 0.032
#define LINE_OFFSET 1.5

#define NOISE_STRENGTH 0.07

uniform sampler2D uDiffuse;
uniform float uTime;
uniform float uProgress;
uniform float uPower;
uniform float uLightMode;
varying vec2 vUv;

float rand(vec2 co){
    return fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453);
}

float squareWave(float x){
    return (
         (4.0/PI * sin(PI*LINE_SIZE*x))
        +(4.0/PI * 1.0/3.0 * sin(3.0*PI*LINE_SIZE*x))
        +(4.0/PI * 1.0/5.0 * sin(5.0*PI*LINE_SIZE*x))
        - LINE_OFFSET
        )*LINE_STRENGTH;
}

vec4 progress(){
     if (vUv.y < uProgress && vUv.y > uProgress - 0.16) {
        return vec4(0.01, 0.06, 0.025, 1.0) * (uProgress - vUv.y);
    } else {
        return vec4(0.0, 0.0, 0.0, 0.0);
    }
}

void main()
{
    float light = clamp(uLightMode, 0.0, 1.0);
    vec4 darkOffGlass = vec4(0.006, 0.013, 0.009, 1.0);
    vec4 lightOffGlass = vec4(0.84, 0.87, 0.85, 1.0);
    vec4 offGlass = mix(darkOffGlass, lightOffGlass, light);
    float power = clamp(uPower, 0.0, 1.0);

    // Completely powered off CRT glass
    if (power <= 0.002) {
        gl_FragColor = offGlass;
        return;
    }

    // Two-stage classic CRT power collapse / expand:
    // Stage 1 (power 1.0 -> 0.42): vertical screen collapses into a glowing horizontal line
    // Stage 2 (power 0.42 -> 0.0): horizontal line shrinks to a fading center phosphor dot
    float vPhase = clamp((power - 0.42) / 0.58, 0.0, 1.0);
    float hPhase = clamp(power / 0.42, 0.0, 1.0);

    // Smooth easing
    float vScale = mix(0.014, 1.0, vPhase * vPhase * (3.0 - 2.0 * vPhase));
    float hScale = mix(0.018, 1.0, hPhase * hPhase);

    vec2 uv = vUv;
    uv.y = (uv.y - 0.5) / vScale + 0.5;
    uv.x = (uv.x - 0.5) / hScale + 0.5;

    // Outside active raster area during collapse/expand -> glass + center beam
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
        float dy = abs(vUv.y - 0.5);
        float dx = abs(vUv.x - 0.5);
        float lineGlow = exp(-dy * 55.0) * smoothstep(hScale * 0.55 + 0.05, 0.0, dx);
        float transitionBoost = sin(power * PI) * 0.45;
        vec4 darkBeam = vec4(0.28, 0.95, 0.52, 1.0) * lineGlow * transitionBoost;
        vec4 lightBeam = vec4(-0.35, -0.1, -0.22, 0.0) * lineGlow * transitionBoost;
        gl_FragColor = offGlass + mix(darkBeam, lightBeam, light);
        return;
    }

    vec4 color = texture2D(uDiffuse, uv);
    float r = rand(uv * uTime);

    vec2 centered = uv - 0.5;
    float vignette = smoothstep(0.92, 0.18, length(centered));

    // Dark phosphor CRT rendering
    vec4 baseGlow = vec4(0.005, 0.02, 0.01, 1.0) * vignette;
    vec4 p = progress();
    vec4 grain = vec4(r * 0.1, r * 0.3, r * 0.15, 0.0) * (p.a + NOISE_STRENGTH);
    vec4 fadedText = color * 0.76;
    float collapseFlash = (1.0 - vPhase) * 0.65 * hPhase;
    vec4 flashTint = vec4(0.35, 1.0, 0.6, 1.0) * collapseFlash;
    vec4 darkCol = (fadedText + baseGlow + p + grain + squareWave(uv.y)) * (0.64 + 0.36 * vignette);
    darkCol = mix(darkOffGlass, darkCol + flashTint, smoothstep(0.0, 0.18, power));

    // Light white-terminal CRT rendering (razor-sharp clean white screen with subtle scanlines)
    float lightScan = squareWave(uv.y) * 0.11;
    float lightGrain = (r - 0.5) * 0.008;
    vec3 lightSweep = vec3(-0.008, 0.004, -0.002) * (p.a * 3.0);
    vec4 lightCol = vec4(
        color.rgb + vec3(lightScan + lightGrain) + lightSweep,
        1.0
    );
    lightCol.rgb *= (0.965 + 0.035 * vignette);
    lightCol.rgb = clamp(lightCol.rgb, 0.0, 1.0);
    lightCol = mix(lightOffGlass, lightCol, smoothstep(0.0, 0.18, power));

    gl_FragColor = mix(darkCol, lightCol, light);
}
