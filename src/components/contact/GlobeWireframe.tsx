"use client"

import * as React from "react"
import { useEffect, useRef, useState, useCallback } from "react"
import * as d3 from "d3"
import { feature } from "topojson-client"
import type { Topology, GeometryCollection, GeometryObject } from "topojson-specification"
import type { GeoPermissibleObjects } from "d3"
import { GLOBE_CITY_COORDINATES } from "@/data/contact"
import { cn } from "@/lib/utils"

export interface GlobeWireframeProps {
  width?: number
  height?: number
  className?: string
  strokeColor?: string
  strokeWidth?: number
  graticuleColor?: string
  graticuleOpacity?: number
  sphereOutlineColor?: string
  sphereOutlineWidth?: number
  autoRotate?: boolean
  autoRotateSpeed?: number
  rotateCities?: readonly string[] | string[]
  initialRotation?: [number, number]
  enableInteraction?: boolean
  showGraticule?: boolean
  scale?: number
}

interface GeoFeature {
  type: string
  geometry: GeometryObject
  properties: Record<string, unknown>
}

interface WorldAtlasTopology extends Topology {
  objects: { countries: GeometryCollection }
}

export function GlobeWireframe({
  width = 480,
  height = 480,
  className,
  strokeColor = "#f59e0b",
  strokeWidth = 0.85,
  graticuleColor = "#f59e0b",
  graticuleOpacity = 0.16,
  sphereOutlineColor = "#f59e0b",
  sphereOutlineWidth = 1.1,
  autoRotate = true,
  autoRotateSpeed = 0.35,
  rotateCities,
  initialRotation = [13.5784, -9.6412],
  enableInteraction = true,
  showGraticule = true,
  scale = 1,
}: GlobeWireframeProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [worldData, setWorldData] = useState<GeoFeature[]>([])
  const [rotation, setRotation] = useState<[number, number]>(initialRotation)
  const [isDragging, setIsDragging] = useState(false)
  const [lastMouse, setLastMouse] = useState<[number, number]>([0, 0])
  const [isVisible, setIsVisible] = useState(false)
  const animFrameRef = useRef<number | null>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let active = true
    fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((topology: WorldAtlasTopology) => {
        if (!active) return
        const geo = feature(topology, topology.objects.countries)
        if ("features" in geo) {
          setWorldData(geo.features as unknown as GeoFeature[])
        }
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!autoRotate || !isVisible || isDragging) return
    let lastTime = performance.now()
    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000
      lastTime = now
      setRotation((prev) => [(prev[0] + autoRotateSpeed * dt * 20) % 360, prev[1]])
      animFrameRef.current = requestAnimationFrame(tick)
    }
    animFrameRef.current = requestAnimationFrame(tick)
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
    }
  }, [autoRotate, autoRotateSpeed, isVisible, isDragging])

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<SVGSVGElement>) => {
      if (!enableInteraction) return
      setIsDragging(true)
      setLastMouse([e.clientX, e.clientY])
      e.currentTarget.setPointerCapture(e.pointerId)
    },
    [enableInteraction],
  )

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<SVGSVGElement>) => {
      if (!isDragging || !enableInteraction) return
      const dx = e.clientX - lastMouse[0]
      const dy = e.clientY - lastMouse[1]
      setLastMouse([e.clientX, e.clientY])
      setRotation((prev) => [
        prev[0] + dx * 0.4,
        Math.max(-60, Math.min(60, prev[1] - dy * 0.4)),
      ])
    },
    [isDragging, enableInteraction, lastMouse],
  )

  const handlePointerUp = useCallback(
    (e: React.PointerEvent<SVGSVGElement>) => {
      if (!isDragging) return
      setIsDragging(false)
      e.currentTarget.releasePointerCapture(e.pointerId)
    },
    [isDragging],
  )

  useEffect(() => {
    const svgEl = svgRef.current
    if (!svgEl) return
    const svg = d3.select(svgEl)
    svg.selectAll("*").remove()

    const radius = (Math.min(width, height) / 2) * 0.88 * scale
    const projection = d3
      .geoOrthographic()
      .scale(radius)
      .translate([width / 2, height / 2])
      .rotate([rotation[0], rotation[1], 0])
      .clipAngle(90)

    const path = d3.geoPath(projection)

    svg
      .append("path")
      .datum({ type: "Sphere" } as GeoPermissibleObjects)
      .attr("d", path)
      .attr("fill", "transparent")
      .attr("stroke", sphereOutlineColor)
      .attr("stroke-width", sphereOutlineWidth)
      .attr("stroke-opacity", 0.35)

    if (showGraticule) {
      const graticule = d3.geoGraticule10()
      svg
        .append("path")
        .datum(graticule as GeoPermissibleObjects)
        .attr("d", path)
        .attr("fill", "none")
        .attr("stroke", graticuleColor)
        .attr("stroke-width", 0.5)
        .attr("stroke-opacity", graticuleOpacity)
    }

    if (worldData.length > 0) {
      svg
        .selectAll(".country")
        .data(worldData)
        .enter()
        .append("path")
        .attr("class", "country")
        .attr("d", (d) => path(d as unknown as GeoPermissibleObjects) || "")
        .attr("fill", "rgba(245, 158, 11, 0.04)")
        .attr("stroke", strokeColor)
        .attr("stroke-width", strokeWidth)
        .attr("stroke-opacity", 0.55)
    }

    const cityKeys =
      rotateCities && rotateCities.length > 0
        ? rotateCities
        : (Object.keys(GLOBE_CITY_COORDINATES) as string[])

    cityKeys.forEach((cityKey) => {
      const coords = GLOBE_CITY_COORDINATES[cityKey]
      if (!coords) return
      const [lat, lon] = coords
      const projected = projection([lon, lat])
      if (projected) {
        svg
          .append("circle")
          .attr("cx", projected[0])
          .attr("cy", projected[1])
          .attr("r", 3)
          .attr("fill", "#f59e0b")
          .attr("fill-opacity", 0.9)
      }
    })
  }, [
    worldData,
    rotation,
    rotateCities,
    width,
    height,
    scale,
    strokeColor,
    strokeWidth,
    graticuleColor,
    graticuleOpacity,
    sphereOutlineColor,
    sphereOutlineWidth,
    showGraticule,
  ])

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative flex w-full items-center justify-center overflow-hidden select-none",
        enableInteraction ? "cursor-grab active:cursor-grabbing" : "",
        className,
      )}
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full max-w-[440px]"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        aria-hidden="true"
      />
    </div>
  )
}