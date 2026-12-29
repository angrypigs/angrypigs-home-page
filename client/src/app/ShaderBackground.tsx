import { useEffect, useRef } from 'react'
import fragmentSource from './background.frag?raw'

const vertexSource = `
    attribute vec2 aPosition;
    varying vec2 vUv;

    void main() {
        vUv = aPosition * 0.5 + 0.5;
        gl_Position = vec4(aPosition, 0.0, 1.0);
    }
`

const frameInterval = 1000 / 24

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
    const shader = gl.createShader(type)
    if (!shader) return null

    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader

    console.warn('Nie udało się skompilować shadera tła.', gl.getShaderInfoLog(shader))
    gl.deleteShader(shader)
    return null
}

export function ShaderBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const context = canvas.getContext('webgl', {
            antialias: false,
            depth: false,
            powerPreference: 'low-power',
            failIfMajorPerformanceCaveat: true,
        })
        if (!context) return
        const gl = context

        const vertex = compileShader(gl, gl.VERTEX_SHADER, vertexSource)
        const fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource)
        const program = gl.createProgram()
        const vertices = gl.createBuffer()
        const dispose = () => {
            gl.deleteBuffer(vertices)
            gl.deleteProgram(program)
            gl.deleteShader(vertex)
            gl.deleteShader(fragment)
        }

        if (!vertex || !fragment || !program || !vertices) {
            dispose()
            return
        }

        gl.attachShader(program, vertex)
        gl.attachShader(program, fragment)
        gl.bindAttribLocation(program, 0, 'aPosition')
        gl.linkProgram(program)
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            dispose()
            return
        }

        gl.useProgram(program)
        gl.bindBuffer(gl.ARRAY_BUFFER, vertices)
        // Jeden trójkąt pokrywa cały ekran, a jego nadmiar WebGL przycina.
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
        gl.enableVertexAttribArray(0)

        const timeUniform = gl.getUniformLocation(program, 'uTime')
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
        let frameId = 0
        let lastFrame = 0
        let time = 0

        function draw() {
            gl.uniform1f(timeUniform, time)
            gl.drawArrays(gl.TRIANGLES, 0, 3)
        }

        const resize = () => {
            const width = Math.max(1, canvas.clientWidth)
            const height = Math.max(1, canvas.clientHeight)
            const scale = Math.min(0.5, 640 / width, 360 / height)
            canvas.width = Math.max(1, Math.round(width * scale))
            canvas.height = Math.max(1, Math.round(height * scale))
            gl.viewport(0, 0, canvas.width, canvas.height)
            draw()
        }

        function frame(now: number) {
            if (gl.isContextLost()) return
            const elapsed = now - lastFrame
            if (elapsed >= frameInterval) {
                const step = elapsed - (elapsed % frameInterval)
                lastFrame += step
                time = (time + step / 1000) % 24
                draw()
            }
            frameId = requestAnimationFrame(frame)
        }

        function updateAnimation() {
            cancelAnimationFrame(frameId)
            if (document.hidden || reducedMotion.matches || gl.isContextLost()) return
            lastFrame = performance.now()
            frameId = requestAnimationFrame(frame)
        }

        resize()
        updateAnimation()
        window.addEventListener('resize', resize)
        document.addEventListener('visibilitychange', updateAnimation)
        reducedMotion.addEventListener('change', updateAnimation)

        return () => {
            cancelAnimationFrame(frameId)
            window.removeEventListener('resize', resize)
            document.removeEventListener('visibilitychange', updateAnimation)
            reducedMotion.removeEventListener('change', updateAnimation)
            dispose()
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
        />
    )
}
