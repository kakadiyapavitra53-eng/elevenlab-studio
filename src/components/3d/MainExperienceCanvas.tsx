import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface MainExperienceCanvasProps {
  activeSection: string;
  focusedServiceIndex: number | null;
  onServiceSelect?: (index: number) => void;
  scrollProgress: number;
}

export const MainExperienceCanvas: React.FC<MainExperienceCanvasProps> = ({
  activeSection,
  focusedServiceIndex,
  onServiceSelect,
  scrollProgress,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isWebGLSupported, setIsWebGLSupported] = useState(true);

  const stateRef = useRef({
    activeSection,
    focusedServiceIndex,
    scrollProgress,
    mouseX: 0,
    mouseY: 0,
    targetMouseX: 0,
    targetMouseY: 0,
    isMobile: false,
    reducedMotion: false,
  });

  useEffect(() => {
    stateRef.current.activeSection = activeSection;
    stateRef.current.focusedServiceIndex = focusedServiceIndex;
    stateRef.current.scrollProgress = scrollProgress;
  }, [activeSection, focusedServiceIndex, scrollProgress]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    stateRef.current.isMobile = isMobile;
    stateRef.current.reducedMotion = prefersReducedMotion;

    // ==========================================
    // 1. SCENE SETUP (Studio Dark Environment)
    // ==========================================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x080808);
    scene.fog = new THREE.FogExp2(0x080808, 0.04);

    // Camera setup with architectural FOV
    const camera = new THREE.PerspectiveCamera(
      38,
      window.innerWidth / window.innerHeight,
      0.1,
      80
    );
    camera.position.set(0, 0.3, 8.2);

    // Renderer setup
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setIsWebGLSupported(false);
      return;
    }

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // ==========================================
    // 2. STUDIO LIGHTING (Minimal, Premium, Cinematic)
    // ==========================================
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    // Main Studio Key Light (Pure neutral white)
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(6, 9, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.bias = -0.0001;
    scene.add(keyLight);

    // Single Restrained Electric Blue Accent Light (#4D9FFF)
    const cobaltRimLight = new THREE.DirectionalLight(0x4d9fff, 1.2);
    cobaltRimLight.position.set(-6, 4, -4);
    scene.add(cobaltRimLight);

    // Soft Fill / Ground Bounce
    const bounceLight = new THREE.DirectionalLight(0x161616, 0.6);
    bounceLight.position.set(0, -6, 3);
    scene.add(bounceLight);

    // Global Group
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // ==========================================
    // 3. ARCHITECTURAL FLOOR & PERSPECTIVE GRID
    // ==========================================
    const floorGeo = new THREE.PlaneGeometry(70, 70);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x080808,
      roughness: 0.85,
      metalness: 0.25,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.2;
    floor.receiveShadow = true;
    worldGroup.add(floor);

    const grid = new THREE.GridHelper(60, 60, 0x1f1f1f, 0x111111);
    grid.position.y = -2.19;
    worldGroup.add(grid);

    // ==========================================
    // 4. HERO 3D COMPOSITION
    // 1 Laptop + 1 Smartphone + 1 3D Layered Browser + 1 ElevenLab Studio Centerpiece
    // ==========================================
    const heroGroup = new THREE.Group();
    heroGroup.position.set(0, -0.15, 0);
    worldGroup.add(heroGroup);

    // 4.0 Studio Pedestal (Matte Graphite + Chamfered Cobalt Ring)
    const pedestalGeo = new THREE.CylinderGeometry(2.6, 2.8, 0.22, 48);
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0x121212,
      roughness: 0.45,
      metalness: 0.7,
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.y = -1.15;
    pedestal.receiveShadow = true;
    pedestal.castShadow = true;
    heroGroup.add(pedestal);

    const ringGeo = new THREE.TorusGeometry(2.62, 0.015, 16, 64);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x4d9fff,
      roughness: 0.2,
      metalness: 0.9,
    });
    const chamferRing = new THREE.Mesh(ringGeo, ringMat);
    chamferRing.rotation.x = Math.PI / 2;
    chamferRing.position.y = -1.03;
    heroGroup.add(chamferRing);

    // 4.1 Minimal ElevenLab Studio "11" Monolith Centerpiece
    const monolithGroup = new THREE.Group();
    monolithGroup.position.set(0, 0.35, -0.6);
    heroGroup.add(monolithGroup);

    const pillarMat = new THREE.MeshStandardMaterial({
      color: 0x181818,
      roughness: 0.3,
      metalness: 0.85,
    });

    const pillar1 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.2, 0.18), pillarMat);
    pillar1.position.x = -0.22;
    pillar1.castShadow = true;
    monolithGroup.add(pillar1);

    const pillar2 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.2, 0.18), pillarMat);
    pillar2.position.x = 0.22;
    pillar2.castShadow = true;
    monolithGroup.add(pillar2);

    const accentTop1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.182, 0.05, 0.182),
      new THREE.MeshStandardMaterial({ color: 0x4d9fff, roughness: 0.2, metalness: 0.8 })
    );
    accentTop1.position.set(-0.22, 0.62, 0);
    monolithGroup.add(accentTop1);

    const accentTop2 = new THREE.Mesh(
      new THREE.BoxGeometry(0.182, 0.05, 0.182),
      new THREE.MeshStandardMaterial({ color: 0x4d9fff, roughness: 0.2, metalness: 0.8 })
    );
    accentTop2.position.set(0.22, 0.62, 0);
    monolithGroup.add(accentTop2);

    // 4.2 Studio Laptop (Dark Graphite & Matte Aluminum)
    const laptopGroup = new THREE.Group();
    laptopGroup.position.set(-0.35, -0.85, 0.25);
    laptopGroup.rotation.y = 0.22;

    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x161616,
      roughness: 0.35,
      metalness: 0.85,
    });

    // Base chassis
    const baseGeo = new THREE.BoxGeometry(2.1, 0.05, 1.4);
    const laptopBase = new THREE.Mesh(baseGeo, darkMetalMat);
    laptopBase.castShadow = true;
    laptopBase.receiveShadow = true;
    laptopGroup.add(laptopBase);

    // Keyboard well & trackpad
    const keyboardMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 0.01, 0.75),
      new THREE.MeshStandardMaterial({ color: 0x0a0a0a, roughness: 0.8, metalness: 0.1 })
    );
    keyboardMesh.position.set(0, 0.03, -0.15);
    laptopGroup.add(keyboardMesh);

    const trackpadMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.005, 0.45),
      new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.3, metalness: 0.4 })
    );
    trackpadMesh.position.set(0, 0.03, 0.42);
    laptopGroup.add(trackpadMesh);

    // Screen Lid (Angled realistically at 105°)
    const screenHinge = new THREE.Group();
    screenHinge.position.set(0, 0.03, -0.68);
    screenHinge.rotation.x = -0.22;
    laptopGroup.add(screenHinge);

    const lidMesh = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.35, 0.04), darkMetalMat);
    lidMesh.position.set(0, 0.68, 0);
    lidMesh.castShadow = true;
    screenHinge.add(lidMesh);

    // Screen Display Surface
    const screenMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.98, 1.22),
      new THREE.MeshBasicMaterial({ color: 0x0d121c })
    );
    screenMesh.position.set(0, 0.68, 0.022);
    screenHinge.add(screenMesh);

    // Minimal editorial website UI on laptop screen
    const navBar = new THREE.Mesh(
      new THREE.PlaneGeometry(1.8, 0.04),
      new THREE.MeshBasicMaterial({ color: 0x242a38 })
    );
    navBar.position.set(0, 1.2, 0.024);
    screenHinge.add(navBar);

    const heroTitle = new THREE.Mesh(
      new THREE.PlaneGeometry(1.1, 0.08),
      new THREE.MeshBasicMaterial({ color: 0xf5f5f5 })
    );
    heroTitle.position.set(-0.35, 0.95, 0.024);
    screenHinge.add(heroTitle);

    const heroSubtitle = new THREE.Mesh(
      new THREE.PlaneGeometry(0.75, 0.05),
      new THREE.MeshBasicMaterial({ color: 0x4d9fff })
    );
    heroSubtitle.position.set(-0.52, 0.82, 0.024);
    screenHinge.add(heroSubtitle);

    for (let c = 0; c < 2; c++) {
      const card = new THREE.Mesh(
        new THREE.PlaneGeometry(0.85, 0.45),
        new THREE.MeshBasicMaterial({ color: 0x151b26 })
      );
      card.position.set(-0.48 + c * 0.96, 0.45, 0.024);
      screenHinge.add(card);
    }

    heroGroup.add(laptopGroup);

    // 4.3 Studio Smartphone (Minimal Matte Chassis & Glass Face)
    const phoneGroup = new THREE.Group();
    phoneGroup.position.set(1.45, -0.65, 0.45);
    phoneGroup.rotation.set(-0.08, -0.35, 0.05);

    const phoneBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.58, 1.18, 0.045),
      new THREE.MeshStandardMaterial({
        color: 0x181818,
        roughness: 0.25,
        metalness: 0.9,
      })
    );
    phoneBody.castShadow = true;
    phoneGroup.add(phoneBody);

    const phoneScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.53, 1.1),
      new THREE.MeshBasicMaterial({ color: 0x0a0e16 })
    );
    phoneScreen.position.z = 0.024;
    phoneGroup.add(phoneScreen);

    const phoneCtaPill = new THREE.Mesh(
      new THREE.PlaneGeometry(0.4, 0.06),
      new THREE.MeshBasicMaterial({ color: 0x4d9fff })
    );
    phoneCtaPill.position.set(0, -0.35, 0.026);
    phoneGroup.add(phoneCtaPill);

    heroGroup.add(phoneGroup);

    // 4.4 Layered 3D Browser Object (Floating Spatial Architecture)
    const browserGroup = new THREE.Group();
    browserGroup.position.set(-1.2, 0.9, -0.9);
    browserGroup.rotation.set(0.08, 0.25, -0.04);

    const smokedGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x141822,
      transmission: 0.75,
      opacity: 0.85,
      transparent: true,
      roughness: 0.2,
      metalness: 0.2,
      ior: 1.25,
    });

    const browserFrame = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.5), smokedGlassMat);
    browserGroup.add(browserFrame);

    const browserBorder = new THREE.Mesh(
      new THREE.BoxGeometry(2.42, 1.52, 0.01),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        wireframe: true,
        transparent: true,
        opacity: 0.12,
      })
    );
    browserGroup.add(browserBorder);

    // Floating UI Layer inside browser
    const floatLayer = new THREE.Mesh(
      new THREE.PlaneGeometry(1.0, 0.6),
      new THREE.MeshBasicMaterial({ color: 0x1f2738, transparent: true, opacity: 0.9 })
    );
    floatLayer.position.set(0.4, -0.1, 0.15);
    browserGroup.add(floatLayer);

    const floatPill = new THREE.Mesh(
      new THREE.PlaneGeometry(0.5, 0.06),
      new THREE.MeshBasicMaterial({ color: 0x4d9fff })
    );
    floatPill.position.set(0.4, -0.22, 0.18);
    browserGroup.add(floatPill);

    heroGroup.add(browserGroup);

    // ==========================================
    // 5. DISCIPLINE 3D NODES (Services, SEO, AI, Video, 3D Web)
    // Distributed in 3D world space
    // ==========================================
    const disciplineNodesGroup = new THREE.Group();
    worldGroup.add(disciplineNodesGroup);

    // 5.1 AI Connected Node Structure (Minimal Graph)
    const aiNodeGroup = new THREE.Group();
    aiNodeGroup.position.set(2.8, -0.2, -1.8);
    disciplineNodesGroup.add(aiNodeGroup);

    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0x4d9fff,
      roughness: 0.2,
      metalness: 0.9,
    });
    const nodeCoords = [
      [0, 0, 0],
      [0.6, 0.5, 0.2],
      [-0.5, 0.4, -0.2],
      [0.4, -0.5, -0.1],
      [-0.4, -0.4, 0.3],
    ];

    nodeCoords.forEach(([nx, ny, nz]) => {
      const nodeMesh = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 16), nodeMat);
      nodeMesh.position.set(nx, ny, nz);
      aiNodeGroup.add(nodeMesh);
    });

    // Connector lines for AI node
    const lineGeo = new THREE.BufferGeometry();
    const points: number[] = [];
    for (let i = 0; i < nodeCoords.length; i++) {
      for (let j = i + 1; j < nodeCoords.length; j++) {
        points.push(...nodeCoords[i], ...nodeCoords[j]);
      }
    }
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x4d9fff,
      transparent: true,
      opacity: 0.35,
    });
    const nodeLines = new THREE.LineSegments(lineGeo, lineMat);
    aiNodeGroup.add(nodeLines);

    // ==========================================
    // 6. MOUSE & RESIZE LISTENERS
    // ==========================================
    const handlePointerMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      stateRef.current.targetMouseX = nx;
      stateRef.current.targetMouseY = ny;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, width < 768 ? 1.25 : 2));
      stateRef.current.isMobile = width < 768;
    };

    window.addEventListener('resize', handleResize);

    // ==========================================
    // 7. RENDER & CINEMATIC SCROLL LOOP
    // ==========================================
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const renderLoop = () => {
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse lerp
      stateRef.current.mouseX += (stateRef.current.targetMouseX - stateRef.current.mouseX) * 0.04;
      stateRef.current.mouseY += (stateRef.current.targetMouseY - stateRef.current.mouseY) * 0.04;

      const { mouseX, mouseY, activeSection, scrollProgress, reducedMotion, isMobile } =
        stateRef.current;
      const motion = reducedMotion ? 0.02 : 1.0;

      // Subtle rotation of studio centerstage
      heroGroup.rotation.y =
        Math.sin(elapsedTime * 0.15) * 0.03 * motion + mouseX * 0.08 * motion;
      monolithGroup.rotation.y = elapsedTime * 0.2 * motion;
      browserGroup.position.y = 0.9 + Math.sin(elapsedTime * 0.3) * 0.03 * motion;
      aiNodeGroup.rotation.y = elapsedTime * 0.25 * motion;

      // Cinematic camera choreographies across all website sections
      let targetCamX = mouseX * 0.45 * motion;
      let targetCamY = 0.3 + mouseY * 0.25 * motion;
      let targetCamZ = isMobile ? 9.5 : 8.2;
      let targetLookAtY = 0.15;
      let targetHeroY = -0.15;
      let targetHeroScale = 1.0;

      switch (activeSection) {
        case 'hero':
          targetCamZ = isMobile ? 9.2 : 8.0;
          targetLookAtY = 0.15;
          targetHeroY = -0.15;
          targetHeroScale = 1.0;
          break;

        case 'brand-identity':
          targetCamZ = isMobile ? 10.0 : 9.0;
          targetLookAtY = -0.1;
          targetHeroY = -0.6;
          targetHeroScale = 0.85;
          break;

        case 'about':
        case 'why-us':
          targetCamZ = isMobile ? 9.6 : 8.8;
          targetLookAtY = 0.3;
          targetHeroY = -0.45;
          targetHeroScale = 0.92;
          break;

        case 'team':
          targetCamZ = isMobile ? 9.4 : 8.4;
          targetLookAtY = 0.2;
          targetHeroY = -0.3;
          targetHeroScale = 0.95;
          break;

        case 'services':
        case 'threed-websites':
          targetCamZ = isMobile ? 9.0 : 7.8;
          targetLookAtY = 0.05;
          targetHeroY = -0.2;
          targetHeroScale = 1.05;
          break;

        case 'portfolio':
        case 'showcase':
          targetCamZ = isMobile ? 9.8 : 8.9;
          targetLookAtY = -0.2;
          targetHeroY = -0.6;
          targetHeroScale = 0.88;
          break;

        case 'video':
        case 'seo':
          targetCamZ = isMobile ? 9.6 : 8.6;
          targetLookAtY = 0.1;
          targetHeroY = -0.35;
          targetHeroScale = 0.95;
          break;

        case 'offer':
        case 'pricing':
          targetCamZ = isMobile ? 9.4 : 8.2;
          targetLookAtY = -0.1;
          targetHeroY = -0.25;
          targetHeroScale = 0.98;
          break;

        case 'process':
        case 'faq':
          targetCamZ = isMobile ? 10.2 : 9.2;
          targetLookAtY = 0.0;
          targetHeroY = -0.7;
          targetHeroScale = 0.85;
          break;

        case 'contact':
          targetCamZ = isMobile ? 9.2 : 7.8;
          targetLookAtY = -0.1;
          targetHeroY = -0.2;
          targetHeroScale = 1.0;
          break;

        default:
          targetCamZ = 8.5;
          targetLookAtY = 0.1;
          break;
      }

      // Smooth camera interpolation
      camera.position.x += (targetCamX - camera.position.x) * 0.04;
      camera.position.y += (targetCamY - camera.position.y) * 0.04;
      camera.position.z += (targetCamZ - camera.position.z) * 0.04;
      camera.lookAt(0, targetLookAtY, 0);

      heroGroup.position.y += (targetHeroY - heroGroup.position.y) * 0.04;
      const currentScale = heroGroup.scale.x;
      const newScale = currentScale + (targetHeroScale - currentScale) * 0.04;
      heroGroup.scale.set(newScale, newScale, newScale);

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(renderLoop);
    };

    renderLoop();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [onServiceSelect]);

  if (!isWebGLSupported) {
    return <div className="fixed inset-0 pointer-events-none bg-[#080808]" />;
  }

  return (
    <div
      ref={containerRef}
      id="elevenlab-3d-canvas"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
};
