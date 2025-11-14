"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

export default function InteractiveContainer({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  const [tx, setTx] = useState(0)
  const [ty, setTy] = useState(0)

  useEffect(() => {
    const el = ref.current!
    let dragging = false
    let lastX = 0
    let lastY = 0

    const onPointerDown = (e: PointerEvent) => {
      dragging = true
      lastX = e.clientX
      lastY = e.clientY
      el.setPointerCapture(e.pointerId)
    }
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return
      const dx = e.clientX - lastX
      const dy = e.clientY - lastY
      lastX = e.clientX
      lastY = e.clientY
      setTx((v) => v + dx)
      setTy((v) => v + dy)
    }
    const onPointerUp = (e: PointerEvent) => {
      dragging = false
      try {
        el.releasePointerCapture(e.pointerId)
      } catch {}
    }
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) {
        e.preventDefault()
        const next = Math.min(4, Math.max(0.5, scale - e.deltaY * 0.0015))
        setScale(next)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp") setTy((v) => v + 20)
      if (e.key === "ArrowDown") setTy((v) => v - 20)
      if (e.key === "ArrowLeft") setTx((v) => v + 20)
      if (e.key === "ArrowRight") setTx((v) => v - 20)
      if (e.key === "+" || e.key === "=") setScale((v) => Math.min(4, v + 0.1))
      if (e.key === "-" || e.key === "_") setScale((v) => Math.max(0.5, v - 0.1))
      if (e.key === " ") {
        setScale(1)
        setTx(0)
        setTy(0)
      }
    }

    el.addEventListener("pointerdown", onPointerDown)
    el.addEventListener("pointermove", onPointerMove)
    el.addEventListener("pointerup", onPointerUp)
    el.addEventListener("wheel", onWheel, { passive: false })
    el.addEventListener("keydown", onKey)
    return () => {
      el.removeEventListener("pointerdown", onPointerDown)
      el.removeEventListener("pointermove", onPointerMove)
      el.removeEventListener("pointerup", onPointerUp)
      el.removeEventListener("wheel", onWheel)
      el.removeEventListener("keydown", onKey)
    }
  }, [scale])

  const style = {
    transform: `translate(${tx}px, ${ty}px) scale(${scale})`,
    transition: "transform 80ms linear",
  } as const

  return (
    <div
      ref={ref}
      className={cn("gesture-enabled rounded-lg border bg-muted/30 outline-none", className)}
      role="application"
      aria-label="Interactive map container"
      tabIndex={0}
    >
      <div
        ref={innerRef}
        className="h-[300px] sm:h-[420px] md:h-[540px] lg:h-[640px] xl:h-[720px] 2xl:h-[800px]"
        style={style}
      />
    </div>
  )
}