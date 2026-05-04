import { Renderer, Program, Mesh, Triangle, type OGLRenderingContext } from 'ogl'
import { useEffect, useRef } from 'react'

interface SoftAuroraProps {
  speed?: number
  scale?: number
  brightness?: number
  color1?: string
  color2?: string
  noiseFrequency?: number
  noiseAmplitude?: number
  bandHeight?: number
  bandSpread?: number
  octaveDecay?: number
  layerOffset?: number
  colorSpeed?: number
  enableMouseInteraction?: boolean
  mouseInfluence?: number
  className?: string
}

function hexToVec3(hex: string): [number, number, number] {
  const h = hex.replace('#', '')
  return [
    parseInt(h.slice(0, 2), 16) / 255,
    parseInt(h.slice(2, 4), 16) / 255,
    parseInt(h.slice(4, 6), 16) / 255,
  ]
}

const vertexShader = `
attribute vec2 uv;
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0, 1);
}
`

const fragmentShader = `
precision highp float;

uniform float uTime;
uniform vec3 uResolution;
uniform float uSpeed;
uniform float uScale;
uniform float uBrightness;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform float uNoiseFreq;
uniform float uNoiseAmp;
uniform float uBandHeight;
uniform float uBandSpread;
uniform float uOctaveDecay;
uniform float uLayerOffset;
uniform float uColorSpeed;
uniform vec2 uMouse;
uniform float uMouseInfluence;
uniform bool uEnableMouse;

#define TAU 6.28318

vec3 gradientHash(vec3 p) {
  p = vec3(
    dot(p, vec3(127.1, 311.7, 234.6)),
    dot(p, vec3(269.5, 183.3, 198.3)),
    dot(p, vec3(169.5, 283.3, 156.9))
  );
  vec3 h = fract(sin(p) * 43758.5453123);
  float phi = acos(2.0 * h.x - 1.0);
  float theta = TAU * h.y;
  return vec3(cos(theta) * sin(phi), sin(theta) * cos(phi), cos(phi));
}

float quinticSmooth(float t) {
  float t2 = t * t;
  float t3 = t * t2;
  return 6.0 * t3 * t2 - 15.0 * t2 * t2 + 10.0 * t3;
}

float perlin3D(float amplitude, float frequency, float x, float y, float z) {
  float pz = z * frequency;
  vec3 floored = floor(vec3(x, y, pz) * frequency);
  vec3 frac = fract(vec3(x, y, pz) * frequency);

  float fx = floored.x; float fy = floored.y; float fz = floored.z;
  float cx = fx + 1.0; float cy = fy + 1.0; float cz = fz + 1.0;

  vec3 g000 = gradientHash(vec3(fx, fy, fz));
  vec3 g100 = gradientHash(vec3(cx, fy, fz));
  vec3 g010 = gradientHash(vec3(fx, cy, fz));
  vec3 g110 = gradientHash(vec3(cx, cy, fz));
  vec3 g001 = gradientHash(vec3(fx, fy, cz));
  vec3 g101 = gradientHash(vec3(cx, fy, cz));
  vec3 g011 = gradientHash(vec3(fx, cy, cz));
  vec3 g111 = gradientHash(vec3(cx, cy, cz));

  float d000 = dot(g000, vec3(x - fx, y - fy, pz - fz));
  float d100 = dot(g100, vec3(x - cx, y - fy, pz - fz));
  float d010 = dot(g010, vec3(x - fx, y - cy, pz - fz));
  float d110 = dot(g110, vec3(x - cx, y - cy, pz - fz));
  float d001 = dot(g001, vec3(x - fx, y - fy, pz - cz));
  float d101 = dot(g101, vec3(x - cx, y - fy, pz - cz));
  float d011 = dot(g011, vec3(x - fx, y - cy, pz - cz));
  float d111 = dot(g111, vec3(x - cx, y - cy, pz - cz));

  float sx = quinticSmooth(frac.x);
  float sy = quinticSmooth(frac.y);
  float sz = quinticSmooth(frac.z);

  float lx00 = mix(d000, d100, sx);
  float lx10 = mix(d010, d110, sx);
  float lx01 = mix(d001, d101, sx);
  float lx11 = mix(d011, d111, sx);

  float ly0 = mix(lx00, lx10, sy);
  float ly1 = mix(lx01, lx11, sy);

  return amplitude * mix(ly0, ly1, sz);
}

vec3 cosineGradient(float t, vec3 a, vec3 b, vec3 c, vec3 d) {
  return clamp(a + b * cos(TAU * (c * t + d)), 0.0, 1.0);
}

float auroraGlow(float t, vec2 shift) {
  vec2 uv = gl_FragCoord.xy / uResolution.y;
  uv += shift;

  float noiseVal = 0.0;
  float freq = uNoiseFreq;
  float amp = uNoiseAmp;
  vec2 samplePos = uv * uScale;

  for (float i = 0.0; i < 3.0; i += 1.0) {
    noiseVal += perlin3D(amp, freq, samplePos.x, samplePos.y, t);
    amp *= uOctaveDecay;
    freq *= 2.0;
  }

  float yBand = uv.y * 10.0 - uBandHeight * 10.0;
  return 0.3 * max(exp(uBandSpread * (1.0 - 1.1 * abs(noiseVal + yBand))), 0.0);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  float t = uSpeed * 0.4 * uTime;

  vec2 shift = vec2(0.0);
  if (uEnableMouse) {
    shift = (uMouse - 0.5) * uMouseInfluence;
  }

  vec3 col = vec3(0.0);
  col += 0.99 * auroraGlow(t, shift) * cosineGradient(uv.x + uTime * uSpeed * 0.2 * uColorSpeed, vec3(0.5), vec3(0.5), vec3(1.0), vec3(0.3, 0.20, 0.20)) * uColor1;
  col += 0.99 * auroraGlow(t + uLayerOffset, shift) * cosineGradient(uv.x + uTime * uSpeed * 0.1 * uColorSpeed, vec3(0.5), vec3(0.5), vec3(2.0, 1.0, 0.0), vec3(0.5, 0.20, 0.25)) * uColor2;

  col *= uBrightness;
  float alpha = clamp(length(col), 0.0, 1.0);
  gl_FragColor = vec4(col, alpha);
}
`

export function SoftAurora({
  speed = 0.6,
  scale = 1.5,
  brightness = 1.0,
  color1 = '#4cf479',
  color2 = '#0ea5e9',
  noiseFrequency = 2.5,
  noiseAmplitude = 1.0,
  bandHeight = 0.5,
  bandSpread = 1.0,
  octaveDecay = 0.1,
  layerOffset = 0,
  colorSpeed = 1.0,
  enableMouseInteraction = true,
  mouseInfluence = 0.25,
  className = '',
}: SoftAuroraProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const webglFailedRef = useRef(false)

  useEffect(() => {
    if (!containerRef.current) return

    // Testa suporte a WebGL antes de inicializar
    const testCanvas = document.createElement('canvas')
    const testCtx = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl')
    if (!testCtx) {
      webglFailedRef.current = true
      return
    }

    const container = containerRef.current
    let renderer: InstanceType<typeof Renderer>
    let gl: OGLRenderingContext
    try {
      renderer = new Renderer({ alpha: true, premultipliedAlpha: false })
      gl = renderer.gl
      gl.clearColor(0, 0, 0, 0)
    } catch {
      webglFailedRef.current = true
      return
    }

    let program: Program | undefined = undefined

    function resize() {
      const w = container.offsetWidth || window.innerWidth
      const h = container.offsetHeight || window.innerHeight
      renderer.setSize(w, h)
      if (program) {
        program.uniforms.uResolution.value = [
          gl.canvas.width,
          gl.canvas.height,
          gl.canvas.width / (gl.canvas.height || 1),
        ]
      }
    }

    // ResizeObserver garante redimensionamento correto mesmo no primeiro render
    const resizeObserver = new ResizeObserver(() => resize())
    resizeObserver.observe(container)
    window.addEventListener('resize', resize)

    const geometry = new Triangle(gl)

    program = new Program(gl, {
      vertex: vertexShader,
      fragment: fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: [window.innerWidth, window.innerHeight, window.innerWidth / window.innerHeight] },
        uSpeed: { value: speed },
        uScale: { value: scale },
        uBrightness: { value: brightness },
        uColor1: { value: hexToVec3(color1) },
        uColor2: { value: hexToVec3(color2) },
        uNoiseFreq: { value: noiseFrequency },
        uNoiseAmp: { value: noiseAmplitude },
        uBandHeight: { value: bandHeight },
        uBandSpread: { value: bandSpread },
        uOctaveDecay: { value: octaveDecay },
        uLayerOffset: { value: layerOffset },
        uColorSpeed: { value: colorSpeed },
        uMouse: { value: new Float32Array([0.5, 0.5]) },
        uMouseInfluence: { value: mouseInfluence },
        uEnableMouse: { value: enableMouseInteraction },
      },
    })

    const mesh = new Mesh(gl, { geometry, program })

    gl.canvas.style.position = 'absolute'
    gl.canvas.style.top = '0'
    gl.canvas.style.left = '0'
    gl.canvas.style.width = '100%'
    gl.canvas.style.height = '100%'
    container.appendChild(gl.canvas)

    // Primeiro resize após o canvas estar no DOM
    requestAnimationFrame(() => resize())

    function handleMouseMove(e: MouseEvent) {
      if (!program) return
      const rect = (gl.canvas as HTMLCanvasElement).getBoundingClientRect()
      program.uniforms.uMouse.value = new Float32Array([
        (e.clientX - rect.left) / rect.width,
        1.0 - (e.clientY - rect.top) / rect.height,
      ])
    }

    function handleMouseLeave() {
      if (!program) return
      program.uniforms.uMouse.value = new Float32Array([0.5, 0.5])
    }

    if (enableMouseInteraction) {
      gl.canvas.addEventListener('mousemove', handleMouseMove as EventListener)
      gl.canvas.addEventListener('mouseleave', handleMouseLeave)
    }

    let animationFrameId: number
    let t = 0

    function update() {
      t += 0.016
      if (program) {
        program.uniforms.uTime.value = t
      }
      renderer.render({ scene: mesh })
      animationFrameId = requestAnimationFrame(update)
    }
    animationFrameId = requestAnimationFrame(update)

    return () => {
      cancelAnimationFrame(animationFrameId)
      resizeObserver.disconnect()
      window.removeEventListener('resize', resize)
      if (enableMouseInteraction) {
        gl.canvas.removeEventListener('mousemove', handleMouseMove as EventListener)
        gl.canvas.removeEventListener('mouseleave', handleMouseLeave)
      }
      if (container.contains(gl.canvas)) container.removeChild(gl.canvas)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [speed, scale, brightness, color1, color2, noiseFrequency, noiseAmplitude, bandHeight, bandSpread, octaveDecay, layerOffset, colorSpeed, enableMouseInteraction, mouseInfluence])

  // Fallback CSS animado quando WebGL não está disponível
  const cssFallback = (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        background: `
          radial-gradient(ellipse 80% 50% at 20% 40%, rgba(76,244,121,0.18) 0%, transparent 60%),
          radial-gradient(ellipse 60% 40% at 80% 60%, rgba(14,165,233,0.15) 0%, transparent 60%)
        `,
        animation: 'aurora-css-pulse 8s ease-in-out infinite alternate',
      }}
    />
  )

  return (
    <>
      <style>{`
        @keyframes aurora-css-pulse {
          0%   { opacity: 0.6; filter: blur(40px); }
          100% { opacity: 1;   filter: blur(60px); }
        }
      `}</style>
      {cssFallback}
      <div
        ref={containerRef}
        className={`w-full h-full ${className}`}
        style={{ position: 'absolute', inset: 0 }}
        aria-hidden="true"
      />
    </>
  )
}
