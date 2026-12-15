import createGlobe from 'cobe';
import { Globe2, LocateFixed } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { formatCoords } from '../../data/countries';
import type { ThemeMode } from '../../hooks/useTheme';
import type { TimeOfDay } from '../../types/calendar';

export interface GlobeHubMarker {
  code: string;
  name: string;
  coords: [number, number];
}

interface OrbitalGlobe3DProps {
  coords: [number, number];
  countryName: string;
  countryCode: string;
  theme: ThemeMode;
  timeOfDay: TimeOfDay;
  pinnedHubs?: GlobeHubMarker[];
}

function normalizeAngleDelta(delta: number): number {
  let d = delta % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function coordsToAngles(coords: [number, number]): { phi: number; theta: number } {
  const [lat, lng] = coords;
  const phi = ((270 - lng) * Math.PI) / 180;
  const theta = Math.max(-0.65, Math.min(0.65, ((lat * Math.PI) / 180) * 0.55));
  return { phi, theta };
}

export function OrbitalGlobe3D({
  coords,
  countryName,
  countryCode,
  theme,
  timeOfDay,
  pinnedHubs = [],
}: OrbitalGlobe3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const initialAngles = coordsToAngles(coords);
  const currentPhiRef = useRef<number>(initialAngles.phi);
  const currentThetaRef = useRef<number>(initialAngles.theta);
  const targetPhiRef = useRef<number>(initialAngles.phi);
  const targetThetaRef = useRef<number>(initialAngles.theta);

  const isDraggingRef = useRef(false);
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null);
  const dragOffsetPhiRef = useRef(0);
  const dragOffsetThetaRef = useRef(0);
  const isVisibleRef = useRef(true);
  const coordsRef = useRef<[number, number]>(coords);
  const activeCodeRef = useRef<string>(countryCode);
  const pinnedHubsRef = useRef<GlobeHubMarker[]>(pinnedHubs);

  useEffect(() => {
    coordsRef.current = coords;
    activeCodeRef.current = countryCode;
    const next = coordsToAngles(coords);
    targetPhiRef.current = next.phi;
    targetThetaRef.current = next.theta;
    dragOffsetPhiRef.current = 0;
    dragOffsetThetaRef.current = 0;
  }, [coords, countryCode]);

  useEffect(() => {
    pinnedHubsRef.current = pinnedHubs;
  }, [pinnedHubs]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDark = theme === 'dark';

    const glowColor: [number, number, number] = isDark
      ? timeOfDay === 'sunset' || timeOfDay === 'dawn'
        ? [0.45, 0.35, 0.9]
        : [0.16, 0.65, 0.95]
      : [0.42, 0.72, 0.98];

    let frameTick = 0;
    let globe: ReturnType<typeof createGlobe> | undefined;
    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        width: 440,
        height: 440,
        phi: currentPhiRef.current,
        theta: currentThetaRef.current,
        dark: isDark ? 1 : 0,
        diffuse: isDark ? 1.45 : 1.15,
        mapSamples: 14000,
        mapBrightness: isDark ? 6.5 : 3.2,
        baseColor: isDark ? [0.09, 0.14, 0.28] : [0.85, 0.9, 0.98],
        markerColor: isDark ? [0.13, 0.92, 0.85] : [0.02, 0.55, 0.82],
        glowColor,
        markers: [{ location: coordsRef.current, size: 0.1 }],
        onRender: (state) => {
          if (!isVisibleRef.current) return;
          frameTick += 0.06;

          if (!isDraggingRef.current && !prefersReduced) {
            dragOffsetPhiRef.current *= 0.96;
            dragOffsetThetaRef.current *= 0.94;
          }

          const desiredPhi = targetPhiRef.current + dragOffsetPhiRef.current;
          const desiredTheta = Math.max(
            -0.8,
            Math.min(0.8, targetThetaRef.current + dragOffsetThetaRef.current)
          );

          const dPhi = normalizeAngleDelta(desiredPhi - currentPhiRef.current);
          const dTheta = desiredTheta - currentThetaRef.current;

          const lerp = prefersReduced ? 1 : 0.08;
          currentPhiRef.current += dPhi * lerp;
          currentThetaRef.current += dTheta * lerp;

          state.phi = currentPhiRef.current;
          state.theta = currentThetaRef.current;

          const activeSize = prefersReduced
            ? 0.1
            : 0.092 + Math.sin(frameTick) * 0.02;

          const secondaryMarkers = pinnedHubsRef.current
            .filter((h) => h.code !== activeCodeRef.current)
            .map((h) => ({ location: h.coords, size: 0.052 }));

          state.markers = [
            ...secondaryMarkers,
            { location: coordsRef.current, size: activeSize },
          ];
        },
      });
    } catch {
      setWebglFailed(true);
    }

    return () => {
      globe?.destroy();
    };
  }, [theme, timeOfDay]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !lastPointerRef.current) return;
    const dx = e.clientX - lastPointerRef.current.x;
    const dy = e.clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    dragOffsetPhiRef.current += dx * 0.009;
    dragOffsetThetaRef.current = Math.max(
      -0.65,
      Math.min(0.65, dragOffsetThetaRef.current + dy * 0.007)
    );
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
    lastPointerRef.current = null;
  };

  const beaconCount = new Set([countryCode, ...pinnedHubs.map((h) => h.code)]).size;

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center justify-center select-none"
    >
      {/* 3D Orbital Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        title={`3D Earth locked on ${countryName} — drag to orbit`}
        className="relative flex h-[210px] w-[210px] cursor-grab items-center justify-center active:cursor-grabbing sm:h-[224px] sm:w-[224px]"
        style={{ perspective: '900px' }}
      >
        {/* Outer tilted 3D orbital ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          style={{ transform: 'rotateX(70deg) rotateZ(-16deg)' }}
        >
          <div className="orbit-spin relative h-[228px] w-[228px] rounded-full border border-cyan-400/35 shadow-[0_0_24px_rgba(34,211,238,0.18)]">
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
          </div>
        </div>

        {/* Counter-tilted secondary telemetry ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          style={{ transform: 'rotateX(68deg) rotateZ(24deg)' }}
        >
          <div className="orbit-spin-reverse relative h-[212px] w-[212px] rounded-full border border-dashed border-fuchsia-400/25">
            <span className="absolute top-1/2 right-0 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-fuchsia-400 shadow-[0_0_8px_#e879f9]" />
          </div>
        </div>

        {/* Radial core aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-full bg-cyan-500/12 blur-xl dark:bg-cyan-400/15"
        />

        {webglFailed ? (
          <div className="flex h-[190px] w-[190px] flex-col items-center justify-center rounded-full border border-cyan-500/35 bg-gradient-to-br from-cyan-500/15 via-indigo-500/15 to-fuchsia-500/15">
            <Globe2 className="h-12 w-12 text-cyan-400" />
            <span className="mt-2 font-mono text-xs font-bold text-cyan-300">
              {countryCode}
            </span>
          </div>
        ) : (
          <canvas
            ref={canvasRef}
            width={440}
            height={440}
            aria-label={`Interactive 3D Earth globe centered on ${countryName}`}
            className="relative z-10 h-[210px] w-[210px] rounded-full sm:h-[224px] sm:w-[224px]"
          />
        )}
      </div>

      {/* GPS & Multi-Beacon Telemetry Pill */}
      <div className="mt-1 flex flex-wrap items-center justify-center gap-1.5">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-700 dark:text-cyan-300">
          <LocateFixed className="h-3 w-3 text-cyan-500" />
          <span>{formatCoords(coords)}</span>
        </div>
        {beaconCount > 1 && (
          <span
            title={`${beaconCount} active hub beacons on 3D globe`}
            className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-300"
          >
            {beaconCount} beacons
          </span>
        )}
      </div>
    </div>
  );
}
