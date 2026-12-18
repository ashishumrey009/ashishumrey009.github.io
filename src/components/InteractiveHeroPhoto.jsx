import React, { useState, useEffect, useRef, useCallback } from 'react';

/**
 * InteractiveHeroPhoto
 * Sleek 3D cursor-tilting holographic portrait card synced with the active Studio Theme.
 */
const InteractiveHeroPhoto = ({
  photoSrc = `${process.env.PUBLIC_URL}/ashish-pic.jpeg`,
  name = 'Ashish Umrey',
  accentHex = '#C8FF00',
  accent2Hex = '#34D399',
}) => {
  const containerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const target = useRef({
    tiltX: 0,
    tiltY: 0,
    transX: 0,
    transY: 0,
    glareX: 50,
    glareY: 50,
    glareOpacity: 0.12,
  });

  const current = useRef({
    tiltX: 0,
    tiltY: 0,
    transX: 0,
    transY: 0,
    glareX: 50,
    glareY: 50,
    glareOpacity: 0.12,
  });

  const [transformState, setTransformState] = useState(current.current);
  const rafId = useRef(null);

  const handlePointerMove = useCallback((clientX, clientY) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const normX = Math.max(-1, Math.min(1, (clientX - centerX) / (window.innerWidth / 2)));
    const normY = Math.max(-1, Math.min(1, (clientY - centerY) / (window.innerHeight / 2)));

    target.current.tiltX = -normY * 14;
    target.current.tiltY = normX * 14;
    target.current.transX = normX * 10;
    target.current.transY = normY * 10;

    const localX = ((clientX - rect.left) / rect.width) * 100;
    const localY = ((clientY - rect.top) / rect.height) * 100;
    target.current.glareX = Math.max(8, Math.min(92, localX));
    target.current.glareY = Math.max(8, Math.min(92, localY));
    target.current.glareOpacity = 0.28;
  }, []);

  const handlePointerLeave = useCallback(() => {
    target.current.tiltX = 0;
    target.current.tiltY = 0;
    target.current.transX = 0;
    target.current.transY = 0;
    target.current.glareOpacity = 0.08;
  }, []);

  useEffect(() => {
    const onMouseMove = (e) => handlePointerMove(e.clientX, e.clientY);
    const onTouchMove = (e) => {
      if (e.touches && e.touches.length > 0) {
        handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [handlePointerMove, handlePointerLeave]);

  useEffect(() => {
    let isRunning = true;
    const lerpFactor = 0.12;

    const tick = () => {
      if (!isRunning) return;
      const c = current.current;
      const t = target.current;

      const dTX = t.tiltX - c.tiltX;
      const dTY = t.tiltY - c.tiltY;
      const dTrX = t.transX - c.transX;
      const dTrY = t.transY - c.transY;

      if (
        Math.abs(dTX) > 0.01 ||
        Math.abs(dTY) > 0.01 ||
        Math.abs(dTrX) > 0.01 ||
        Math.abs(dTrY) > 0.01
      ) {
        c.tiltX += dTX * lerpFactor;
        c.tiltY += dTY * lerpFactor;
        c.transX += dTrX * lerpFactor;
        c.transY += dTrY * lerpFactor;
        c.glareX += (t.glareX - c.glareX) * lerpFactor;
        c.glareY += (t.glareY - c.glareY) * lerpFactor;
        c.glareOpacity += (t.glareOpacity - c.glareOpacity) * lerpFactor;

        setTransformState({
          tiltX: Math.round(c.tiltX * 100) / 100,
          tiltY: Math.round(c.tiltY * 100) / 100,
          transX: Math.round(c.transX * 100) / 100,
          transY: Math.round(c.transY * 100) / 100,
          glareX: Math.round(c.glareX * 10) / 10,
          glareY: Math.round(c.glareY * 10) / 10,
          glareOpacity: Math.round(c.glareOpacity * 100) / 100,
        });
      }
      rafId.current = requestAnimationFrame(tick);
    };

    rafId.current = requestAnimationFrame(tick);
    return () => {
      isRunning = false;
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  const { tiltX, tiltY, transX, transY, glareX, glareY, glareOpacity } = transformState;

  return (
    <div className="portrait-stage">
      <div
        ref={containerRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="portrait-gimbal-wrap"
      >
        <div
          className="portrait-gimbal"
          style={{
            transform: `perspective(1100px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translate3d(${transX}px, ${transY}px, 0px) scale(${isHovered ? 1.03 : 1})`,
          }}
        >
          {/* Ambient radial glow synced to studio accent */}
          <div
            className="portrait-ambient"
            style={{
              background: `radial-gradient(circle, ${accentHex}40 0%, ${accent2Hex}22 55%, transparent 75%)`,
              transform: `translate3d(${-transX * 1.2}px, ${-transY * 1.2}px, -20px) scale(1.18)`,
            }}
          />

          {/* Subtle conic orbital ring */}
          <div
            className="portrait-ring"
            style={{
              background: `conic-gradient(from 0deg, transparent 0deg, ${accentHex} 90deg, ${accent2Hex} 180deg, transparent 270deg, ${accentHex} 360deg)`,
            }}
          />

          {/* Main Portrait Frame */}
          <div className="portrait-frame">
            <img
              src={photoSrc}
              alt={name}
              draggable={false}
              style={{
                transform: `scale(1.1) translate3d(${-transX * 0.4}px, ${-transY * 0.4}px, 0)`,
              }}
            />
            <div
              className="portrait-glare"
              style={{
                background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,${glareOpacity}) 0%, ${accentHex}22 28%, transparent 65%)`,
              }}
            />
          </div>

          {/* Floating depth badges */}
          <div
            className="portrait-badge top-right"
            style={{
              transform: `translate3d(${transX * 0.65}px, ${transY * 0.65}px, 60px)`,
              borderColor: `${accentHex}55`,
              color: accentHex,
            }}
          >
            <span className="portrait-badge-dot" style={{ background: accentHex }} />
            <span>SMTS · Athenahealth</span>
          </div>

          <div
            className="portrait-badge bottom-left"
            style={{
              transform: `translate3d(${transX * 0.65}px, ${transY * 0.65}px, 70px)`,
              borderColor: `${accent2Hex}55`,
              color: accent2Hex,
            }}
          >
            <span>5+ Yrs · React &amp; Spring</span>
          </div>
        </div>
      </div>

      <div className="portrait-caption">
        <span>ASHISH UMREY · CHENNAI, IN</span>
        <span style={{ color: accentHex }}>3D DEPTH GIMBAL</span>
      </div>
    </div>
  );
};

export default InteractiveHeroPhoto;
