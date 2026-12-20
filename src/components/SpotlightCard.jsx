import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Interactive cursor-tracking spotlight card with optional subtle 3D tilt.
 */
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(37, 99, 235, 0.11)',
  tilt = false,
  ...motionProps
}) {
  const cardRef = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0, opacity: 0 });
  const [rotation, setRotation] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setPos({ x, y, opacity: 1 });

    if (tilt) {
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const ry = ((x - cx) / cx) * 3.5;
      const rx = -((y - cy) / cy) * 3.5;
      setRotation({ rx, ry });
    }
  };

  const handleMouseLeave = () => {
    setPos((p) => ({ ...p, opacity: 0 }));
    if (tilt) {
      setRotation({ rx: 0, ry: 0 });
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        tilt
          ? {
              transform: `perspective(1100px) rotateX(${rotation.rx}deg) rotateY(${rotation.ry}deg)`,
              transition: 'transform 0.18s ease-out',
            }
          : undefined
      }
      className={`relative overflow-hidden ${className}`}
      {...motionProps}
    >
      {/* Radial cursor spotlight sheen */}
      <div
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: pos.opacity,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 65%)`,
        }}
      />
      <div className="relative z-10 flex h-full flex-col justify-between">
        {children}
      </div>
    </motion.div>
  );
}
