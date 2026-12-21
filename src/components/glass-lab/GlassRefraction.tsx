import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode, RefObject } from 'react'

type Snapshot = {
  canvas: HTMLCanvasElement
  width: number
  height: number
  captureMs: number
  scrollY: number
}

/** 用 html2canvas 把舞台区域（或整个视口）拍成一张纹理，供玻璃实例共享 */
export function useStageSnapshot(
  stageRef: RefObject<HTMLElement | null> | undefined,
  enabled: boolean,
  revision: number,
  mode: 'stage' | 'viewport' = 'stage',
) {
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [capturing, setCapturing] = useState(false)

  useEffect(() => {
    if (!enabled) return
    const stage = stageRef?.current
    if (mode === 'stage' && !stage) return

    let cancelled = false
    let resizeTimer = 0
    const run = async () => {
      setCapturing(true)
      setSnapshot(null)
      const started = performance.now()
      try {
        await document.fonts.ready
        const { default: html2canvas } = await import('html2canvas-pro')
        const stageRect = stage?.getBoundingClientRect()
        const target = mode === 'viewport' ? document.body : (stage as HTMLElement)
        const shot = await html2canvas(target, {
          backgroundColor: null,
          scale: mode === 'viewport' ? 0.8 : 1,
          logging: false,
          useCORS: true,
          ...(mode === 'viewport'
            ? {
                x: window.scrollX,
                y: window.scrollY,
                width: window.innerWidth,
                height: window.innerHeight,
                windowWidth: document.documentElement.clientWidth,
                windowHeight: document.documentElement.clientHeight,
              }
            : {}),
          ignoreElements: (element) =>
            element instanceof HTMLElement &&
            element.hasAttribute('data-glass-ignore'),
        })
        if (cancelled) return
        setSnapshot({
          canvas: shot,
          width: mode === 'viewport' ? window.innerWidth : Math.round(stageRect?.width ?? 0),
          height: mode === 'viewport' ? window.innerHeight : Math.round(stageRect?.height ?? 0),
          captureMs: Math.round(performance.now() - started),
          scrollY: mode === 'viewport' ? window.scrollY : 0,
        })
        setError(null)
        setError(null)
      } catch (cause) {
        if (cancelled) return
        setError(cause instanceof Error ? cause.message : '截图失败')
      } finally {
        if (!cancelled) setCapturing(false)
      }
    }

    void run()

    const onResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => void run(), 450)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelled = true
      window.clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
    }
  }, [stageRef, enabled, revision, mode])

  return { snapshot, error, capturing, clear: () => setSnapshot(null) }
}

const VERTEX_SHADER = `
attribute vec2 a_position;
varying vec2 v_uv;

void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`

const FRAGMENT_SHADER = `
precision mediump float;

uniform sampler2D u_image;
uniform vec2 u_resolution;
uniform vec2 u_textureSize;
uniform vec2 u_offset;
uniform float u_radius;
uniform float u_blur;
uniform float u_edgeWidth;
uniform float u_rimWidth;
uniform float u_edgeStrength;
uniform float u_rimStrength;
uniform float u_darken;
uniform float u_exposure;

varying vec2 v_uv;

float roundedRectSDF(vec2 point, vec2 halfSize, float radius) {
  vec2 q = abs(point) - halfSize + radius;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
}

void main() {
  vec2 pixel = v_uv * u_resolution;
  vec2 halfSize = u_resolution * 0.5;
  vec2 local = pixel - halfSize;

  float distanceToEdge = roundedRectSDF(local, halfSize, u_radius);
  float inside = max(-distanceToEdge, 0.0);

  vec2 normal = normalize(local + vec2(0.0001));

  float edgeIntensity = exp(-inside / u_edgeWidth);
  float rimIntensity = exp(-inside / u_rimWidth);
  vec2 refraction = normal * (edgeIntensity * u_edgeStrength + rimIntensity * u_rimStrength);

  vec2 pagePixel = u_offset + pixel + refraction;
  vec2 uv = vec2(pagePixel.x / u_textureSize.x, 1.0 - pagePixel.y / u_textureSize.y);

  vec4 color = vec4(0.0);
  float totalWeight = 0.0;
  float stepPx = max(u_blur, 0.5) * 0.55;

  for (int i = -3; i <= 3; i++) {
    for (int j = -3; j <= 3; j++) {
      vec2 offset = vec2(float(i), float(j));
      float weight = exp(-dot(offset, offset) / 6.0);
      vec2 texel = offset * stepPx / u_textureSize;
      color += texture2D(u_image, uv + texel) * weight;
      totalWeight += weight;
    }
  }

  color /= totalWeight;

  vec3 glass = mix(color.rgb, vec3(0.035, 0.035, 0.05), u_darken);
  glass *= u_exposure;
  glass += vec3(1.0) * (rimIntensity * 0.24 + edgeIntensity * 0.07);

  float mask = 1.0 - smoothstep(-1.0, 1.0, distanceToEdge);
  gl_FragColor = vec4(glass, mask);
}
`

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader))
    gl.deleteShader(shader)
    return null
  }
  return shader
}

function createProgram(gl: WebGLRenderingContext) {
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER)
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
  if (!vertex || !fragment) return null

  const program = gl.createProgram()
  if (!program) return null

  gl.attachShader(program, vertex)
  gl.attachShader(program, fragment)
  gl.linkProgram(program)
  gl.deleteShader(vertex)
  gl.deleteShader(fragment)

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(program))
    gl.deleteProgram(program)
    return null
  }
  return program
}

type GlassRefractionProps = {
  snapshot: Snapshot | null
  stageRef?: RefObject<HTMLElement | null>
  viewport?: boolean
  radius?: number
  blur?: number
  edgeStrength?: number
  rimStrength?: number
  darken?: number
  exposure?: number
  enabled?: boolean
  onDraw?: (ms: number, width: number, height: number) => void
  className?: string
  children?: ReactNode
}

/** 在内容后方渲染一层 WebGL 折射：采样舞台截图，在圆角边缘做位移和模糊 */
export function GlassRefraction({
  snapshot,
  stageRef,
  viewport = false,
  radius = 24,
  blur = 12,
  edgeStrength = 14,
  rimStrength = 6,
  darken = 0.48,
  exposure = 1,
  enabled = true,
  onDraw,
  className,
  children,
}: GlassRefractionProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [failed, setFailed] = useState(false)

  const render = useCallback(() => {
    const host = hostRef.current
    const stage = stageRef?.current
    const canvas = canvasRef.current
    if (!host || !canvas || !snapshot) return
    if (!viewport && !stage) return

    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: false })
    if (!gl) {
      setFailed(true)
      return
    }

    const program = createProgram(gl)
    if (!program) {
      setFailed(true)
      return
    }

    const hostRect = host.getBoundingClientRect()
    const stageRect = stage?.getBoundingClientRect()
    const width = Math.max(1, Math.round(hostRect.width))
    const height = Math.max(1, Math.round(hostRect.height))
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
    }
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`

    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    )

    const positionLoc = gl.getAttribLocation(program, 'a_position')
    gl.enableVertexAttribArray(positionLoc)
    gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0)

    const texture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, snapshot.canvas)

    gl.useProgram(program)
    gl.uniform1i(gl.getUniformLocation(program, 'u_image'), 0)
    gl.uniform2f(gl.getUniformLocation(program, 'u_resolution'), width, height)
    gl.uniform2f(gl.getUniformLocation(program, 'u_textureSize'), snapshot.width, snapshot.height)
    gl.uniform2f(
      gl.getUniformLocation(program, 'u_offset'),
      viewport ? hostRect.left : hostRect.left - (stageRect?.left ?? 0),
      viewport ? hostRect.top : hostRect.top - (stageRect?.top ?? 0),
    )
    gl.uniform1f(gl.getUniformLocation(program, 'u_radius'), radius)
    gl.uniform1f(gl.getUniformLocation(program, 'u_blur'), blur)
    gl.uniform1f(gl.getUniformLocation(program, 'u_edgeWidth'), 26)
    gl.uniform1f(gl.getUniformLocation(program, 'u_rimWidth'), 5)
    gl.uniform1f(gl.getUniformLocation(program, 'u_edgeStrength'), edgeStrength)
    gl.uniform1f(gl.getUniformLocation(program, 'u_rimStrength'), rimStrength)
    gl.uniform1f(gl.getUniformLocation(program, 'u_darken'), darken)
    gl.uniform1f(gl.getUniformLocation(program, 'u_exposure'), exposure)

    const started = performance.now()
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    // 读回一个像素，强制管线同步，测到的才是真实绘制耗时
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4))

    onDraw?.(performance.now() - started, width, height)

    gl.deleteTexture(texture)
    gl.deleteBuffer(buffer)
    gl.deleteProgram(program)
  }, [
    darken,
    edgeStrength,
    exposure,
    onDraw,
    radius,
    rimStrength,
    snapshot,
    stageRef,
    blur,
    viewport,
  ])

  useEffect(() => {
    if (!enabled || !snapshot) return
    const host = hostRef.current
    if (!host) return

    let frame = 0
    const schedule = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(render)
    }

    schedule()
    const observer = new ResizeObserver(schedule)
    observer.observe(host)

    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', schedule)
    }
  }, [enabled, render, snapshot])

  return (
    <div ref={hostRef} className={className} data-glass-ignore>
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          borderRadius: radius,
          opacity: enabled && snapshot && !failed ? 1 : 0,
          transition: 'opacity 200ms ease',
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
