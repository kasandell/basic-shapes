"use client"
// components/AnimatedWaveform.js
import { useEffect, useRef } from 'react'

const AnimatedWaveform = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    // @ts-ignore
    const ctx = canvas.getContext('2d')
    let animationFrameId: number
    let time = 0

    const resize = () => {

      // @ts-ignore
      canvas.width = canvas.offsetWidth
      // @ts-ignore
      canvas.height = canvas.offsetHeight
    }

    const animate = () => {
      // @ts-ignore
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // @ts-ignore
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0)
      gradient.addColorStop(0, '#000000');//'#3b82f6')
      gradient.addColorStop(0.5, '#808080');//'#4338ca'
      gradient.addColorStop(1, '#000000');//'#3b82f6')
      ctx.strokeStyle = gradient
      ctx.lineWidth = 1

      const drawWave = (amplitude: number, frequency: number, speed: number) => {
        ctx.beginPath()
        // @ts-ignore
        for (let x = 0; x < canvas.width; x++) {
          const y = amplitude * Math.sin((x * frequency + time * speed) * Math.PI / 180)
          // @ts-ignore
          ctx.lineTo(x, canvas.height / 2 + y)
        }
        ctx.stroke()
      }

      drawWave(100, 0.2, 1)
      drawWave(150, 0.3, 2)
      drawWave(80, 0.4, 3)

      time += 1
      animationFrameId = requestAnimationFrame(animate)
    }

    resize()
    animate()

    window.addEventListener('resize', resize)

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return <canvas ref={canvasRef} className="w-full h-auto md:h-full" />
}

export default AnimatedWaveform
