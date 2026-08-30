import React, { useState, useEffect, useRef } from 'react';
import { Box, Layers, RotateCw, ArrowRight, Eye } from 'lucide-react';
import { GOOGLE_FORM_URL } from '../data/portfolioData';

export const ThreeDWebsiteSection: React.FC = () => {
  const [wireframeMode, setWireframeMode] = useState<boolean>(false);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let angleX = 0.35;
    let angleY = 0.5;
    let isDragging = false;
    let lastMouseX = 0;
    let lastMouseY = 0;
    let animationFrameId: number;

    const handleMouseDown = (e: MouseEvent) => {
      isDragging = true;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastMouseX;
      const dy = e.clientY - lastMouseY;
      angleY += dx * 0.008;
      angleX += dy * 0.008;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    canvas.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    const render = () => {
      if (autoRotate && !isDragging) {
        angleY += 0.008;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const size = Math.min(canvas.width, canvas.height) * 0.35;

      // Studio floor grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      const gridSize = 28;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // 3D Isometric Studio Device / Monolith
      const w = 1.3;
      const h = 0.85;
      const d = 0.08;

      const rawVerts = [
        [-w, -h, -d], [w, -h, -d], [w, h, -d], [-w, h, -d],
        [-w, -h, d], [w, -h, d], [w, h, d], [-w, h, d]
      ];

      const projected = rawVerts.map(([vx, vy, vz]) => {
        let y1 = vy * Math.cos(angleX) - vz * Math.sin(angleX);
        let z1 = vy * Math.sin(angleX) + vz * Math.cos(angleX);
        let x2 = vx * Math.cos(angleY) + z1 * Math.sin(angleY);
        let z2 = -vx * Math.sin(angleY) + z1 * Math.cos(angleY);

        const distance = 4.2;
        const fov = size / (distance + z2);
        return {
          x: cx + x2 * fov * 2.2,
          y: cy + y1 * fov * 2.2,
          z: z2
        };
      });

      // Faces
      if (!wireframeMode) {
        const faces = [
          [0, 1, 2, 3], // back
          [4, 5, 6, 7], // front
          [0, 1, 5, 4], // bottom
          [2, 3, 7, 6], // top
          [0, 3, 7, 4], // left
          [1, 2, 6, 5]  // right
        ];

        faces.forEach((face, idx) => {
          ctx.beginPath();
          ctx.moveTo(projected[face[0]].x, projected[face[0]].y);
          for (let i = 1; i < face.length; i++) {
            ctx.lineTo(projected[face[i]].x, projected[face[i]].y);
          }
          ctx.closePath();
          ctx.fillStyle = idx === 1 ? '#141822' : idx === 3 ? '#1c1c1c' : '#111111';
          ctx.fill();
        });
      }

      // Edges
      const edges = [
        [0,1],[1,2],[2,3],[3,0],
        [4,5],[5,6],[6,7],[7,4],
        [0,4],[1,5],[2,6],[3,7]
      ];

      ctx.lineWidth = 1.5;
      edges.forEach(([i1, i2]) => {
        ctx.beginPath();
        ctx.moveTo(projected[i1].x, projected[i1].y);
        ctx.lineTo(projected[i2].x, projected[i2].y);
        ctx.strokeStyle = wireframeMode ? '#4D9FFF' : 'rgba(255, 255, 255, 0.2)';
        ctx.stroke();
      });

      // Subtle UI Lines inside front face if not wireframe
      if (!wireframeMode) {
        ctx.strokeStyle = '#4D9FFF';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx - 30, cy - 20);
        ctx.lineTo(cx + 40, cy - 20);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255,255,255,0.4)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx - 30, cy);
        ctx.lineTo(cx + 10, cy);
        ctx.moveTo(cx - 30, cy + 15);
        ctx.lineTo(cx + 25, cy + 15);
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      canvas.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [autoRotate, wireframeMode]);

  const capabilities = [
    {
      title: 'Three.js & WebGL',
      desc: 'Hardware-accelerated 3D graphics and custom shaders tuned for high frame rates.',
      icon: Box,
    },
    {
      title: 'Scroll-Triggered Camera',
      desc: 'Seamless camera transitions and object reveals synchronized with scroll progression.',
      icon: Layers,
    },
    {
      title: 'Interactive 3D Assets',
      desc: '360° product rotations, depth effects, and spatial micro-interactions.',
      icon: RotateCw,
    },
  ];

  return (
    <section id="threed-websites" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Header */}
      <div className="max-w-3xl mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] border border-white/10 text-[#A0A0A0] text-xs font-mono tracking-widest uppercase mb-4">
          <span>Specialized Discipline</span>
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#F5F5F5] tracking-tight mb-6 font-display leading-[1.08]">
          DON&apos;T JUST BUILD A WEBSITE.{' '}
          <span className="text-[#4D9FFF]">BUILD AN EXPERIENCE.</span>
        </h2>
        <p className="text-base sm:text-lg text-[#A0A0A0] leading-relaxed">
          We create immersive 3D websites that combine design, interaction and technology to create memorable digital experiences.
        </p>
      </div>

      {/* Main Interactive Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#141414] border border-white/10 rounded-2xl p-6 sm:p-10">
        {/* Left Interactive 3D Canvas */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="bg-[#080808] border border-white/10 rounded-xl overflow-hidden flex flex-col items-center">
            {/* Viewport Top Bar */}
            <div className="w-full px-4 py-3 bg-[#111111] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-white/20" />
                <span className="text-[11px] font-mono text-[#A0A0A0]">Studio 3D Viewport</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#181818] border border-white/10 text-[#4D9FFF]">
                Three.js Engine
              </span>
            </div>

            {/* Canvas */}
            <div className="relative w-full aspect-[4/3] max-h-[360px] flex items-center justify-center cursor-grab active:cursor-grabbing">
              <canvas
                ref={canvasRef}
                width={560}
                height={380}
                className="w-full h-full object-contain"
              />
              <div className="absolute bottom-3 left-4 text-[10px] font-mono text-[#A0A0A0] pointer-events-none opacity-60">
                Drag to rotate device in 3D
              </div>
            </div>

            {/* Controls */}
            <div className="w-full px-4 py-3 bg-[#111111] border-t border-white/10 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setWireframeMode(!wireframeMode)}
                className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors flex items-center gap-1 cursor-pointer ${
                  wireframeMode
                    ? 'bg-[#4D9FFF] text-[#080808] font-bold'
                    : 'bg-[#181818] text-[#A0A0A0] hover:text-white border border-white/10'
                }`}
              >
                <Eye className="w-3 h-3" />
                <span>Wireframe</span>
              </button>

              <button
                type="button"
                onClick={() => setAutoRotate(!autoRotate)}
                className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors flex items-center gap-1 cursor-pointer ${
                  autoRotate
                    ? 'bg-[#181818] text-[#4D9FFF] border border-[#4D9FFF]/40'
                    : 'bg-[#181818] text-[#A0A0A0] hover:text-white border border-white/10'
                }`}
              >
                <RotateCw className="w-3 h-3" />
                <span>Rotation</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Feature Highlights & CTA */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-[#F5F5F5] mb-3 font-display">
              Why Brands Choose 3D Websites
            </h3>
            <p className="text-[#A0A0A0] text-sm leading-relaxed mb-6">
              Standard 2D layouts fade into the background. A custom 3D web experience commands visitor attention, showcases your product from every dimension, and builds instant brand authority.
            </p>

            <div className="space-y-3">
              {capabilities.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.title}
                    className="p-4 rounded-xl bg-[#111111] border border-white/10 flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#181818] border border-white/10 flex items-center justify-center text-[#4D9FFF] shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#F5F5F5] mb-0.5 font-display">
                        {cap.title}
                      </h4>
                      <p className="text-[11px] text-[#A0A0A0] leading-snug">{cap.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-white/10">
            <a
              id="threed-section-cta"
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-6 rounded-lg font-bold text-xs tracking-wider text-[#080808] bg-[#4D9FFF] hover:bg-[#68aeff] transition-colors flex items-center justify-center gap-2 cursor-pointer uppercase"
            >
              <span>Build My 3D Website</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
