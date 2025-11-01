'use client'
import { gsap } from 'gsap'
import { useEffect, useRef } from 'react'

export type LoadingOverlayProps = {
  isLoading: boolean
}

const LoadingOverlay = ({ isLoading }: LoadingOverlayProps) => {
  const cubeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isLoading || !cubeRef.current) return

    const tl = gsap.timeline({
      repeat: -1,
      yoyo: true,
      defaults: { ease: 'power2.inOut' },
    })

    tl.to(cubeRef.current, {
      rotateX: 360,
      rotateY: 360,
      duration: 3.5,
      scale: 1.1,
      boxShadow: '0 0 40px rgba(59,130,246,0.7)',
    }).to(cubeRef.current, {
      scale: 0.9,
      rotateZ: 180,
      boxShadow: '0 0 40px rgba(147,51,234,0.7)',
      background:
        'linear-gradient(135deg, rgba(59,130,246,0.9), rgba(147,51,234,0.9))',
      duration: 3.5,
    })

    // ✅ Return a valid cleanup function (void → no type error)
    return () => {
      tl.kill()
    }
  }, [isLoading])

  if (!isLoading) return null

  return (
    <div className='fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-md z-50'>
      <div
        ref={cubeRef}
        className='w-16 h-16 bg-linear-to-br from-blue-500 to-purple-500 rounded-xl shadow-[0_0_25px_rgba(59,130,246,0.5)]'
        style={{
          transformStyle: 'preserve-3d',
        }}
      ></div>
    </div>
  )
}

export default LoadingOverlay
