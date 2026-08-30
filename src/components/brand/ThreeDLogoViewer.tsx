import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Play, RotateCcw, Sparkles, Layers, Box, Eye } from 'lucide-react';

export type ThreeDMaterialMode = 'matte-graphite' | 'brushed-titanium' | 'smoked-obsidian' | 'cobalt-specular';

interface ThreeDLogoViewerProps {
  interactive?: boolean;
  autoAnimate?: boolean;
  materialMode?: ThreeDMaterialMode;
  onAnimationComplete?: () => void;
  className?: string;
  showControls?: boolean;
}

export const ThreeDLogoViewer: React.FC<ThreeDLogoViewerProps> = ({
  interactive = true,
  autoAnimate = true,
  materialMode: initialMaterialMode = 'matte-graphite',
  className = '',
  showControls = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [materialMode, setMaterialMode] = useState<ThreeDMaterialMode>(initialMaterialMode);
  const [isPlayingAnimation, setIsPlayingAnimation] = useState(false);
  const [animationStepText, setAnimationStepText] = useState('Interactive 3D Stage');
  const [cameraView, setCameraView] = useState<'perspective' | 'front' | 'top' | 'isometric'>('perspective');

  const animTimelineRef = useRef({
    playing: false,
    startTime: 0,
    duration: 6.5, // 6.5s cinematic sequence
  });

  const sceneStateRef = useRef<{
    scene: THREE.Scene | null;
    camera: THREE.PerspectiveCamera | null;
    renderer: THREE.WebGLRenderer | null;
    logoGroup: THREE.Group | null;
    leftPillarMesh: THREE.Mesh | null;
    rightPillarMesh: THREE.Mesh | null;
    accentMesh: THREE.Mesh | null;
    groundMesh: THREE.Mesh | null;
    keyLight: THREE.DirectionalLight | null;
    rimLight: THREE.DirectionalLight | null;
    spotLight: THREE.SpotLight | null;
    textMeshGroup: THREE.Group | null;
    isInteracting: boolean;
    mouseX: number;
    mouseY: number;
    targetRotationX: number;
    targetRotationY: number;
  }>({
    scene: null,
    camera: null,
    renderer: null,
    logoGroup: null,
    leftPillarMesh: null,
    rightPillarMesh: null,
    accentMesh: null,
    groundMesh: null,
    keyLight: null,
    rimLight: null,
    spotLight: null,
    textMeshGroup: null,
    isInteracting: false,
    mouseX: 0,
    mouseY: 0,
    targetRotationX: 0.1,
    targetRotationY: -0.25,
  });

  // Replay cinematic animation
  const triggerCinematicAnimation = () => {
    setIsPlayingAnimation(true);
    animTimelineRef.current.playing = true;
    animTimelineRef.current.startTime = performance.now() / 1000;
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);
    scene.fog = new THREE.FogExp2(0x0a0a0a, 0.05);

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / container.clientHeight,
      0.1,
      50
    );
    camera.position.set(0, 0.4, 5.8);

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // 4. Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 7, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.bias = -0.0001;
    scene.add(keyLight);

    // Electric Blue Rim Light (#4D9FFF)
    const rimLight = new THREE.DirectionalLight(0x4d9fff, 1.8);
    rimLight.position.set(-5, 3, -3);
    scene.add(rimLight);

    // Cinematic Spotlight
    const spotLight = new THREE.SpotLight(0xffffff, 1.5, 15, Math.PI / 6, 0.5, 1);
    spotLight.position.set(0, 6, 3);
    spotLight.castShadow = true;
    scene.add(spotLight);

    // 5. Studio Ground Pedestal with Soft Reflection
    const groundGeo = new THREE.CylinderGeometry(3.2, 3.4, 0.15, 64);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x121212,
      roughness: 0.5,
      metalness: 0.6,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.position.y = -1.45;
    ground.receiveShadow = true;
    scene.add(ground);

    const groundRim = new THREE.Mesh(
      new THREE.TorusGeometry(3.22, 0.015, 16, 64),
      new THREE.MeshStandardMaterial({ color: 0x4d9fff, roughness: 0.2, metalness: 0.9 })
    );
    groundRim.rotation.x = Math.PI / 2;
    groundRim.position.y = -1.37;
    scene.add(groundRim);

    // 6. Construct the 3D Geometric "11" Monoliths via ExtrudeGeometry
    const logoGroup = new THREE.Group();
    logoGroup.position.set(0, -0.1, 0);
    scene.add(logoGroup);

    // Shape 1: Left Monolith Pillar with Chamfered Top
    const leftShape = new THREE.Shape();
    leftShape.moveTo(-0.95, -0.9);
    leftShape.lineTo(-0.35, -0.9);
    leftShape.lineTo(-0.35, 0.85);
    leftShape.lineTo(-0.95, 0.25);
    leftShape.closePath();

    // Shape 2: Right Monolith Pillar with Stepped Elevation
    const rightShape = new THREE.Shape();
    rightShape.moveTo(0.15, -0.75);
    rightShape.lineTo(0.75, -0.75);
    rightShape.lineTo(0.75, 1.05);
    rightShape.lineTo(0.15, 0.45);
    rightShape.closePath();

    const extrudeSettings = {
      steps: 2,
      depth: 0.32,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments: 4,
    };

    const leftGeo = new THREE.ExtrudeGeometry(leftShape, extrudeSettings);
    const rightGeo = new THREE.ExtrudeGeometry(rightShape, extrudeSettings);

    // Materials
    const getPbrMaterials = (mode: ThreeDMaterialMode) => {
      switch (mode) {
        case 'brushed-titanium':
          return {
            leftMat: new THREE.MeshStandardMaterial({
              color: 0x90949c,
              roughness: 0.25,
              metalness: 0.92,
            }),
            rightMat: new THREE.MeshStandardMaterial({
              color: 0xa8acb6,
              roughness: 0.22,
              metalness: 0.95,
            }),
            accentMat: new THREE.MeshStandardMaterial({
              color: 0x4d9fff,
              roughness: 0.15,
              metalness: 0.9,
            }),
          };
        case 'smoked-obsidian':
          return {
            leftMat: new THREE.MeshPhysicalMaterial({
              color: 0x141822,
              roughness: 0.15,
              metalness: 0.2,
              transmission: 0.65,
              opacity: 0.9,
              transparent: true,
              ior: 1.35,
            }),
            rightMat: new THREE.MeshPhysicalMaterial({
              color: 0x181e2b,
              roughness: 0.12,
              metalness: 0.2,
              transmission: 0.6,
              opacity: 0.9,
              transparent: true,
              ior: 1.35,
            }),
            accentMat: new THREE.MeshStandardMaterial({
              color: 0x4d9fff,
              roughness: 0.1,
              metalness: 0.8,
            }),
          };
        case 'cobalt-specular':
          return {
            leftMat: new THREE.MeshStandardMaterial({
              color: 0x182030,
              roughness: 0.3,
              metalness: 0.8,
            }),
            rightMat: new THREE.MeshStandardMaterial({
              color: 0x223250,
              roughness: 0.25,
              metalness: 0.85,
            }),
            accentMat: new THREE.MeshStandardMaterial({
              color: 0x4d9fff,
              roughness: 0.05,
              metalness: 0.95,
            }),
          };
        case 'matte-graphite':
        default:
          return {
            leftMat: new THREE.MeshStandardMaterial({
              color: 0x1c1c1c,
              roughness: 0.4,
              metalness: 0.75,
            }),
            rightMat: new THREE.MeshStandardMaterial({
              color: 0x242424,
              roughness: 0.35,
              metalness: 0.8,
            }),
            accentMat: new THREE.MeshStandardMaterial({
              color: 0x4d9fff,
              roughness: 0.2,
              metalness: 0.85,
            }),
          };
      }
    };

    const initialMats = getPbrMaterials(materialMode);

    const leftMesh = new THREE.Mesh(leftGeo, initialMats.leftMat);
    leftMesh.castShadow = true;
    leftMesh.receiveShadow = true;
    logoGroup.add(leftMesh);

    const rightMesh = new THREE.Mesh(rightGeo, initialMats.rightMat);
    rightMesh.castShadow = true;
    rightMesh.receiveShadow = true;
    logoGroup.add(rightMesh);

    // Cobalt Accent Top Cap on Right Monolith
    const accentGeo = new THREE.BoxGeometry(0.66, 0.06, 0.4);
    const accentMesh = new THREE.Mesh(accentGeo, initialMats.accentMat);
    accentMesh.position.set(0.45, 0.78, 0.16);
    accentMesh.rotation.z = -0.785;
    accentMesh.castShadow = true;
    logoGroup.add(accentMesh);

    // Base Precision Anchor Node Bar
    const nodeBar = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.05, 0.25),
      initialMats.accentMat
    );
    nodeBar.position.set(-0.1, -1.05, 0.16);
    nodeBar.castShadow = true;
    logoGroup.add(nodeBar);

    // Save refs
    sceneStateRef.current = {
      scene,
      camera,
      renderer,
      logoGroup,
      leftPillarMesh: leftMesh,
      rightPillarMesh: rightMesh,
      accentMesh,
      groundMesh: ground,
      keyLight,
      rimLight,
      spotLight,
      textMeshGroup: null,
      isInteracting: false,
      mouseX: 0,
      mouseY: 0,
      targetRotationX: 0.1,
      targetRotationY: -0.25,
    };

    // 7. Mouse Interaction
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;

    const onMouseDown = (e: MouseEvent) => {
      if (!interactive) return;
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!interactive) return;
      if (isDragging) {
        const deltaX = e.clientX - prevMouseX;
        const deltaY = e.clientY - prevMouseY;
        sceneStateRef.current.targetRotationY += deltaX * 0.008;
        sceneStateRef.current.targetRotationX += deltaY * 0.008;
        // Clamp X tilt
        sceneStateRef.current.targetRotationX = Math.max(
          -0.6,
          Math.min(0.6, sceneStateRef.current.targetRotationX)
        );
        prevMouseX = e.clientX;
        prevMouseY = e.clientY;
      }
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    // Resize handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // 8. Animation & Render Loop
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsedTime = clock.getElapsedTime();

      // Handle cinematic animation timeline if active
      if (animTimelineRef.current.playing) {
        const now = performance.now() / 1000;
        const progress = (now - animTimelineRef.current.startTime) / animTimelineRef.current.duration;

        if (progress < 0.2) {
          // Stage 1: Dark screen -> Light emerging (0s - 1.3s)
          setAnimationStepText('1. Subtle studio light emerging from darkness');
          if (keyLight) keyLight.intensity = Math.min(2.2, progress * 8.0);
          if (rimLight) rimLight.intensity = progress * 4.0;
          if (logoGroup) {
            logoGroup.position.z = -2.5 + progress * 5.0;
            logoGroup.rotation.y = -1.2 + progress * 2.0;
          }
        } else if (progress < 0.5) {
          // Stage 2: Symbol emerges with 3D depth revelation (1.3s - 3.2s)
          setAnimationStepText('2. Geometric "11" Monolith reveals 3D extruded facets');
          if (keyLight) keyLight.intensity = 2.2;
          if (rimLight) rimLight.intensity = 1.8;
          if (logoGroup) {
            const t = (progress - 0.2) / 0.3;
            logoGroup.position.z = -1.5 + t * 1.5;
            logoGroup.rotation.y = -0.8 + t * 0.9;
            logoGroup.rotation.x = 0.3 - t * 0.2;
          }
        } else if (progress < 0.8) {
          // Stage 3: Symbol rotates smoothly into perspective (3.2s - 5.2s)
          setAnimationStepText('3. Precision alignment & cobalt rim reflection sweep');
          if (logoGroup) {
            const t = (progress - 0.5) / 0.3;
            logoGroup.position.z = 0;
            logoGroup.rotation.y = 0.1 - t * 0.35;
            logoGroup.rotation.x = 0.1;
          }
        } else if (progress <= 1.0) {
          // Stage 4: Settles into clean resting state (5.2s - 6.5s)
          setAnimationStepText('4. Settled into official ElevenLab Studio identity');
          if (logoGroup) {
            const t = (progress - 0.8) / 0.2;
            logoGroup.rotation.y = -0.25;
            logoGroup.rotation.x = 0.1;
          }
        } else {
          // Completed
          animTimelineRef.current.playing = false;
          setIsPlayingAnimation(false);
          setAnimationStepText('Interactive 3D Stage (Drag to rotate)');
        }
      } else {
        // Idle gentle float / smooth drag interpolation
        if (logoGroup && !isDragging) {
          sceneStateRef.current.targetRotationY += Math.sin(elapsedTime * 0.6) * 0.0008;
        }

        if (logoGroup) {
          logoGroup.rotation.y += (sceneStateRef.current.targetRotationY - logoGroup.rotation.y) * 0.08;
          logoGroup.rotation.x += (sceneStateRef.current.targetRotationX - logoGroup.rotation.x) * 0.08;
        }
      }

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      domEl.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('resize', handleResize);
      if (container.contains(domEl)) {
        container.removeChild(domEl);
      }
      renderer.dispose();
    };
  }, [interactive]);

  // Update materials when materialMode changes
  useEffect(() => {
    const { leftPillarMesh, rightPillarMesh, accentMesh } = sceneStateRef.current;
    if (!leftPillarMesh || !rightPillarMesh || !accentMesh) return;

    switch (materialMode) {
      case 'brushed-titanium':
        leftPillarMesh.material = new THREE.MeshStandardMaterial({
          color: 0x90949c,
          roughness: 0.22,
          metalness: 0.94,
        });
        rightPillarMesh.material = new THREE.MeshStandardMaterial({
          color: 0xa8acb6,
          roughness: 0.2,
          metalness: 0.96,
        });
        accentMesh.material = new THREE.MeshStandardMaterial({
          color: 0x4d9fff,
          roughness: 0.15,
          metalness: 0.9,
        });
        break;
      case 'smoked-obsidian':
        leftPillarMesh.material = new THREE.MeshPhysicalMaterial({
          color: 0x141822,
          roughness: 0.12,
          metalness: 0.2,
          transmission: 0.65,
          opacity: 0.9,
          transparent: true,
          ior: 1.35,
        });
        rightPillarMesh.material = new THREE.MeshPhysicalMaterial({
          color: 0x181e2b,
          roughness: 0.1,
          metalness: 0.2,
          transmission: 0.6,
          opacity: 0.9,
          transparent: true,
          ior: 1.35,
        });
        accentMesh.material = new THREE.MeshStandardMaterial({
          color: 0x4d9fff,
          roughness: 0.1,
          metalness: 0.85,
        });
        break;
      case 'cobalt-specular':
        leftPillarMesh.material = new THREE.MeshStandardMaterial({
          color: 0x182030,
          roughness: 0.28,
          metalness: 0.85,
        });
        rightPillarMesh.material = new THREE.MeshStandardMaterial({
          color: 0x223250,
          roughness: 0.22,
          metalness: 0.9,
        });
        accentMesh.material = new THREE.MeshStandardMaterial({
          color: 0x4d9fff,
          roughness: 0.05,
          metalness: 0.98,
        });
        break;
      case 'matte-graphite':
      default:
        leftPillarMesh.material = new THREE.MeshStandardMaterial({
          color: 0x1c1c1c,
          roughness: 0.4,
          metalness: 0.75,
        });
        rightPillarMesh.material = new THREE.MeshStandardMaterial({
          color: 0x242424,
          roughness: 0.35,
          metalness: 0.8,
        });
        accentMesh.material = new THREE.MeshStandardMaterial({
          color: 0x4d9fff,
          roughness: 0.2,
          metalness: 0.85,
        });
        break;
    }
  }, [materialMode]);

  // Set camera angle preset
  const setCameraPreset = (view: 'perspective' | 'front' | 'top' | 'isometric') => {
    setCameraView(view);
    const { camera } = sceneStateRef.current;
    if (!camera) return;

    switch (view) {
      case 'front':
        sceneStateRef.current.targetRotationX = 0;
        sceneStateRef.current.targetRotationY = 0;
        break;
      case 'isometric':
        sceneStateRef.current.targetRotationX = 0.35;
        sceneStateRef.current.targetRotationY = -0.785;
        break;
      case 'top':
        sceneStateRef.current.targetRotationX = 0.6;
        sceneStateRef.current.targetRotationY = 0;
        break;
      case 'perspective':
      default:
        sceneStateRef.current.targetRotationX = 0.1;
        sceneStateRef.current.targetRotationY = -0.25;
        break;
    }
  };

  return (
    <div className={`relative w-full rounded-2xl bg-[#0a0a0a] border border-white/10 overflow-hidden shadow-2xl ${className}`}>
      {/* Top Bar Header */}
      <div className="absolute top-0 left-0 right-0 z-20 px-4 py-3 bg-[#0e0e0e]/85 backdrop-blur-md border-b border-white/10 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#4D9FFF] animate-pulse" />
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5F5F5]">
            3D LOGO EXTRUSION & SHADER ENGINE
          </span>
        </div>

        {/* Live Animation Status Pill */}
        <div className="px-3 py-1 rounded-full bg-[#161616] border border-white/10 text-[10px] font-mono text-[#A0A0A0] flex items-center gap-1.5">
          <Sparkles className="w-3 h-3 text-[#4D9FFF]" />
          <span className="truncate max-w-[200px] sm:max-w-xs">{animationStepText}</span>
        </div>
      </div>

      {/* WebGL 3D Canvas Mount */}
      <div
        ref={containerRef}
        className="w-full h-[360px] sm:h-[460px] cursor-grab active:cursor-grabbing"
      />

      {/* Bottom Floating Control Bar */}
      {showControls && (
        <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-[#121212]/90 backdrop-blur-md border border-white/10">
          {/* Material Finishes */}
          <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
            <span className="text-[10px] font-mono uppercase text-[#A0A0A0] mr-1 hidden sm:inline-block">
              Material:
            </span>
            {(
              [
                { id: 'matte-graphite', label: 'Matte Graphite' },
                { id: 'brushed-titanium', label: 'Brushed Titanium' },
                { id: 'smoked-obsidian', label: 'Smoked Obsidian' },
                { id: 'cobalt-specular', label: 'Cobalt Studio' },
              ] as const
            ).map((mat) => (
              <button
                key={mat.id}
                type="button"
                onClick={() => setMaterialMode(mat.id)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  materialMode === mat.id
                    ? 'bg-[#4D9FFF] text-[#080808] font-bold'
                    : 'bg-[#1a1a1a] text-[#A0A0A0] hover:text-[#F5F5F5] border border-white/5'
                }`}
              >
                {mat.label}
              </button>
            ))}
          </div>

          {/* View Presets & Animation Replay */}
          <div className="flex items-center gap-2">
            {/* View preset buttons */}
            <div className="flex items-center gap-1 bg-[#1a1a1a] rounded-lg p-0.5 border border-white/10">
              {(
                [
                  { id: 'perspective', label: '3D' },
                  { id: 'front', label: 'Front' },
                  { id: 'isometric', label: 'Iso' },
                ] as const
              ).map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setCameraPreset(v.id)}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors ${
                    cameraView === v.id
                      ? 'bg-[#2a2a2a] text-[#F5F5F5] font-bold'
                      : 'text-[#A0A0A0] hover:text-[#F5F5F5]'
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>

            {/* Replay 3D Sequence Button */}
            <button
              type="button"
              onClick={triggerCinematicAnimation}
              disabled={isPlayingAnimation}
              className="px-3 py-1.5 rounded-lg bg-[#4D9FFF] hover:bg-[#68aeff] disabled:opacity-50 text-[#080808] font-mono font-bold text-[11px] uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {isPlayingAnimation ? (
                <>
                  <RotateCcw className="w-3.5 h-3.5 animate-spin" />
                  <span>Playing...</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Cinematic Intro</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
