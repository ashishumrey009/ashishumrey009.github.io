import React, { useEffect, useRef, useState } from 'react';
import createGlobe from 'cobe';
import { MapPin, Compass, Sparkles } from 'lucide-react';

const LOCATIONS = [
  {
    id: 'chennai',
    city: 'Chennai, IN',
    coords: [13.0827, 80.2707],
    role: 'Athenahealth · SMTS & Scrum Master',
    years: '2021 – Present',
    highlight: '50K daily healthcare tasks · Micro-frontends · Spring Boot',
  },
  {
    id: 'bangalore',
    city: 'Bangalore, IN',
    coords: [12.9716, 77.5946],
    role: 'Oracle Cerner · K12 · SAP Labs · TCS',
    years: '2011–14, 2018–21',
    highlight: 'Healthcare React components, SAP UI5 & enterprise systems',
  },
  {
    id: 'allahabad',
    city: 'Prayagraj, IN',
    coords: [25.4358, 81.8463],
    role: 'MNNIT Allahabad (NIT)',
    years: '2017 – 2019',
    highlight: 'M.Tech Software Engineering · CPI 8.2/10 · ML Traffic Research',
  },
  {
    id: 'bhilai',
    city: 'Durg / Bhilai, IN',
    coords: [21.1938, 81.3509],
    role: 'Bhilai Institute of Technology',
    years: '2007 – 2011',
    highlight: 'B.Tech Computer Science & Engineering · CGPA 7.92/10',
  },
];

// Convert lat/lng to cobe phi/theta focus angles
const locationToAngles = (lat, lng) => [
  Math.PI - ((lng * Math.PI) / 180 - Math.PI / 2),
  (lat * Math.PI) / 180,
];

const CareerGlobe = ({ accentRgb = [0.78, 1, 0], accentHex = '#C8FF00' }) => {
  const hostRef = useRef(null);
  const canvasRef = useRef(null);
  const globeRef = useRef(null);
  const [selectedId, setSelectedId] = useState('chennai');
  const pointerDown = useRef(null);
  const dragOffset = useRef({ phi: 0, theta: 0 });
  const currentAngles = useRef({ phi: 3.1, theta: 0.25 });
  const focusAngles = useRef(null);

  const selected = LOCATIONS.find((l) => l.id === selectedId) || LOCATIONS[0];

  const focusCity = (loc) => {
    setSelectedId(loc.id);
    const [phi, theta] = locationToAngles(loc.coords[0], loc.coords[1]);
    focusAngles.current = { phi, theta };
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const size = Math.min(hostRef.current?.clientWidth || 320, 320);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const [initPhi, initTheta] = locationToAngles(
      LOCATIONS[0].coords[0],
      LOCATIONS[0].coords[1]
    );
    currentAngles.current = { phi: initPhi, theta: initTheta * 0.75 };

    const globe = createGlobe(canvas, {
      devicePixelRatio: dpr,
      width: size,
      height: size,
      phi: currentAngles.current.phi,
      theta: currentAngles.current.theta,
      dark: 1,
      diffuse: 1.4,
      mapSamples: 14000,
      mapBrightness: 6,
      mapBaseBrightness: 0.08,
      baseColor: [0.14, 0.15, 0.2],
      markerColor: accentRgb,
      glowColor: [0.18, 0.2, 0.28],
      markerElevation: 0.06,
      markers: LOCATIONS.map((l) => ({
        id: l.id,
        location: l.coords,
        size: l.id === 'chennai' ? 0.09 : 0.065,
      })),
      arcs: [
        { from: LOCATIONS[3].coords, to: LOCATIONS[1].coords, id: 'arc1' },
        { from: LOCATIONS[1].coords, to: LOCATIONS[2].coords, id: 'arc2' },
        { from: LOCATIONS[2].coords, to: LOCATIONS[0].coords, id: 'arc3' },
      ],
      arcColor: accentRgb,
      arcWidth: 0.8,
      arcHeight: 0.22,
      opacity: 0.92,
    });
    globeRef.current = globe;

    let rafId;
    const animate = () => {
      if (focusAngles.current && !pointerDown.current) {
        const targetPhi = focusAngles.current.phi;
        const targetTheta = focusAngles.current.theta * 0.75;
        currentAngles.current.phi += (targetPhi - currentAngles.current.phi) * 0.08;
        currentAngles.current.theta += (targetTheta - currentAngles.current.theta) * 0.08;
        if (
          Math.abs(targetPhi - currentAngles.current.phi) < 0.004 &&
          Math.abs(targetTheta - currentAngles.current.theta) < 0.004
        ) {
          focusAngles.current = null;
        }
      } else if (!pointerDown.current) {
        currentAngles.current.phi += 0.0032;
      }

      globe.update({
        phi: currentAngles.current.phi + dragOffset.current.phi,
        theta: Math.max(-0.8, Math.min(0.8, currentAngles.current.theta + dragOffset.current.theta)),
        markerColor: accentRgb,
        arcColor: accentRgb,
      });

      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      globe.destroy();
    };
  }, [accentRgb]);

  return (
    <div className="globe-stage">
      <div className="globe-canvas-shell" ref={hostRef}>
        <div
          style={{
            width: 300,
            height: 300,
            margin: '0 auto',
            cursor: 'grab',
            touchAction: 'none',
          }}
          onPointerDown={(e) => {
            pointerDown.current = { x: e.clientX, y: e.clientY };
            focusAngles.current = null;
          }}
          onPointerMove={(e) => {
            if (!pointerDown.current) return;
            const dx = e.clientX - pointerDown.current.x;
            const dy = e.clientY - pointerDown.current.y;
            dragOffset.current = {
              phi: dx * 0.008,
              theta: dy * 0.006,
            };
          }}
          onPointerUp={() => {
            if (pointerDown.current) {
              currentAngles.current.phi += dragOffset.current.phi;
              currentAngles.current.theta += dragOffset.current.theta;
              dragOffset.current = { phi: 0, theta: 0 };
              pointerDown.current = null;
            }
          }}
          onPointerLeave={() => {
            if (pointerDown.current) {
              currentAngles.current.phi += dragOffset.current.phi;
              currentAngles.current.theta += dragOffset.current.theta;
              dragOffset.current = { phi: 0, theta: 0 };
              pointerDown.current = null;
            }
          }}
        >
          {/* Dedicated non-sibling container for Cobe v2 DOM wrapping */}
          <div style={{ width: '100%', height: '100%' }}>
            <canvas
              ref={canvasRef}
              style={{ width: '100%', height: '100%', display: 'block' }}
            />
          </div>
        </div>

        <div className="globe-drag-hint">
          <Compass size={12} style={{ color: accentHex }} />
          <span>Drag globe or click a career hub</span>
        </div>
      </div>

      {/* City Focus Selector Pills */}
      <div className="globe-city-pills">
        {LOCATIONS.map((loc) => {
          const isActive = loc.id === selectedId;
          return (
            <button
              key={loc.id}
              type="button"
              onClick={() => focusCity(loc)}
              className={`globe-city-btn${isActive ? ' active' : ''}`}
            >
              <MapPin size={11} />
              <span>{loc.city.split(',')[0]}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Hub Telemetry */}
      <div className="globe-info-box">
        <div className="globe-info-top">
          <span className="globe-info-city">
            <Sparkles size={12} style={{ color: accentHex }} />
            {selected.city}
          </span>
          <span className="globe-info-years">{selected.years}</span>
        </div>
        <div className="globe-info-role">{selected.role}</div>
        <div className="globe-info-sub">{selected.highlight}</div>
      </div>
    </div>
  );
};

export default CareerGlobe;
