import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const rendererString = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererString);
  } catch {
    return true;
  }
}

function createSoftParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.28, 'rgba(125, 211, 252, 0.85)');
    grad.addColorStop(0.65, 'rgba(139, 92, 246, 0.28)');
    grad.addColorStop(1, 'rgba(5, 7, 13, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGridFloorTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    ctx.strokeStyle = 'rgba(0, 212, 255, 0.22)';
    ctx.lineWidth = 1.5;
    const divisions = 8;
    const step = size / divisions;
    for (let i = 0; i <= divisions; i++) {
      const p = i * step;
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, size);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(size, p);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(139, 92, 246, 0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 16);
  return tex;
}

// Reusable scratch objects to prevent per-frame garbage collection
const _dummy = new THREE.Object3D();
const _tint = new THREE.Color();

export function CyberScene() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFallback, setWebglFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFallback(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x05070d, 1);

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x05070d);
    scene.fog = new THREE.FogExp2(0x05070d, 0.045);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 80);
    camera.position.set(0, 0.35, 11.5);

    // Three-point warm/cool studio lighting contrast
    const hemiLight = new THREE.HemisphereLight(0x38bdf8, 0x0f172a, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 1.8);
    keyLight.position.set(6, 8, 7);
    scene.add(keyLight);

    const cyanRim = new THREE.PointLight(0x00d4ff, 22, 26, 2);
    cyanRim.position.set(-5.5, 3.2, 4);
    scene.add(cyanRim);

    const purpleRim = new THREE.PointLight(0x8b5cf6, 26, 28, 2);
    purpleRim.position.set(6.5, -2.2, 2.5);
    scene.add(purpleRim);

    // Composite multi-part 3D Gyroscopic Orbital Core positioned in deep ambient space
    const reactorGroup = new THREE.Group();
    reactorGroup.position.set(1.9, 1.2, -6.2);
    scene.add(reactorGroup);

    const coreGeo = new THREE.IcosahedronGeometry(1.18, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b1224,
      metalness: 0.9,
      roughness: 0.28,
      clearcoat: 0.85,
      clearcoatRoughness: 0.16,
      emissive: 0x1e1b4b,
      emissiveIntensity: 0.22,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    reactorGroup.add(coreMesh);

    const innerWireGeo = new THREE.OctahedronGeometry(1.48, 0);
    const innerWireMat = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const innerWire = new THREE.Mesh(innerWireGeo, innerWireMat);
    reactorGroup.add(innerWire);

    const ringAGeo = new THREE.TorusGeometry(2.25, 0.042, 16, 72);
    const ringAMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      metalness: 0.9,
      roughness: 0.26,
      emissive: 0x00d4ff,
      emissiveIntensity: 0.14,
    });
    const ringA = new THREE.Mesh(ringAGeo, ringAMat);
    ringA.rotation.x = Math.PI * 0.34;
    reactorGroup.add(ringA);

    const ringBGeo = new THREE.TorusGeometry(2.85, 0.032, 16, 72);
    const ringBMat = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      metalness: 0.78,
      roughness: 0.38,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.28,
    });
    const ringB = new THREE.Mesh(ringBGeo, ringBMat);
    ringB.rotation.y = Math.PI * 0.26;
    ringB.rotation.x = -Math.PI * 0.18;
    reactorGroup.add(ringB);

    const ringCGeo = new THREE.TorusGeometry(3.45, 0.02, 12, 96);
    const ringCMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      metalness: 0.65,
      roughness: 0.5,
      emissive: 0x0284c7,
      emissiveIntensity: 0.18,
    });
    const ringC = new THREE.Mesh(ringCGeo, ringCMat);
    ringC.rotation.x = Math.PI * 0.48;
    ringC.rotation.y = -Math.PI * 0.12;
    reactorGroup.add(ringC);

    //Instanced orbital satellite nodes around the core
    const nodeCount = 24;
    const nodeGeo = new THREE.OctahedronGeometry(0.11, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.5,
      roughness: 0.25,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.42,
    });
    const nodeInstances = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const nodeRadii: number[] = [];
    const nodeAngles: number[] = [];
    const nodeTilts: number[] = [];
    const palette = [0x00d4ff, 0x8b5cf6, 0x3b82f6];
    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 2;
      const radius = 2.15 + (i % 3) * 0.56;
      const tilt = ((i % 5) - 2) * 0.35;
      nodeAngles.push(angle);
      nodeRadii.push(radius);
      nodeTilts.push(tilt);
      _dummy.position.set(
        Math.cos(angle) * radius,
        Math.sin(tilt) * 0.9,
        Math.sin(angle) * radius
      );
      const s = 0.72 + (i % 4) * 0.16;
      _dummy.scale.set(s, s, s);
      _dummy.updateMatrix();
      nodeInstances.setMatrixAt(i, _dummy.matrix);
      _tint.setHex(palette[i % palette.length]);
      nodeInstances.setColorAt(i, _tint);
    }
    nodeInstances.instanceMatrix.needsUpdate = true;
    if (nodeInstances.instanceColor) nodeInstances.instanceColor.needsUpdate = true;
    nodeInstances.computeBoundingSphere();
    reactorGroup.add(nodeInstances);

    // Secondary subtle floating geometric sculpture tucked far lower-left
    const accentGroup = new THREE.Group();
    accentGroup.position.set(-7.8, -3.1, -7.2);
    scene.add(accentGroup);
    const accentGeo = new THREE.DodecahedronGeometry(0.9, 0);
    const accentMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.85,
      roughness: 0.32,
    });
    const accentSolid = new THREE.Mesh(accentGeo, accentMat);
    accentGroup.add(accentSolid);
    const accentFrameGeo = new THREE.EdgesGeometry(new THREE.DodecahedronGeometry(1.16, 0));
    const accentFrameMat = new THREE.LineBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.32,
    });
    const accentFrame = new THREE.LineSegments(accentFrameGeo, accentFrameMat);
    accentGroup.add(accentFrame);

    // Horizon perspective grid plane receding into exponential fog
    const gridTex = createGridFloorTexture();
    gridTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const floorGeo = new THREE.PlaneGeometry(64, 64);
    const floorMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      map: gridTex,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -4.2;
    scene.add(floorMesh);

    // Deep-space particle field
    const particleCount = isSoftwareGl ? 180 : 320;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20 - 3;
      const c = _tint.setHex(palette[i % palette.length]);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const particleTex = createSoftParticleTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.14,
      map: particleTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const state = {
      pointerX: 0,
      pointerY: 0,
      smoothX: 0,
      smoothY: 0,
      scrollProgress: 0,
      smoothScroll: 0,
      contextLost: false,
    };

    const handlePointerMove = (e: PointerEvent) => {
      state.pointerX = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      state.pointerY = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      state.scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      if (w < 900) {
        reactorGroup.position.set(2.4, 3.8, -8.8);
        reactorGroup.scale.setScalar(0.55);
      } else {
        reactorGroup.position.set(1.9, 1.35, -6.2);
        reactorGroup.scale.setScalar(0.92);
      }
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      state.contextLost = true;
    };
    const handleContextRestored = () => {
      state.contextLost = false;
    };

    handleResize();
    handleScroll();
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let isDisposed = false;
    let lastTime = performance.now();
    const startTime = lastTime;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 100);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 8);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 120);
        }
      };
      frameId = window.setTimeout(poll, 8);
    }

    function updateScene(now: number) {
      const dt = Math.min(0.08, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const elapsed = (now - startTime) * 0.001;

      const dampFactor = 1 - Math.exp(-3.2 * dt);
      state.smoothX += (state.pointerX - state.smoothX) * dampFactor;
      state.smoothY += (state.pointerY - state.smoothY) * dampFactor;
      state.smoothScroll += (state.scrollProgress - state.smoothScroll) * dampFactor;

      camera.position.x = state.smoothX * 0.55;
      camera.position.y = 0.35 - state.smoothY * 0.32 - state.smoothScroll * 2.2;
      camera.lookAt(0, -state.smoothScroll * 1.4, -2);

      // Gentle core rotation and orbital motion
      coreMesh.rotation.y = elapsed * 0.16;
      coreMesh.rotation.x = Math.sin(elapsed * 0.25) * 0.18;
      innerWire.rotation.y = -elapsed * 0.22;
      innerWire.rotation.z = elapsed * 0.12;
      ringA.rotation.z = elapsed * 0.24;
      ringB.rotation.z = -elapsed * 0.18;
      ringC.rotation.z = elapsed * 0.11;

      const isNarrow = window.innerWidth < 900;
      const baseX = isNarrow ? 2.4 : 1.9;
      const baseY = isNarrow ? 3.8 : 1.35;
      reactorGroup.position.x = baseX + state.smoothScroll * 4.8 + state.smoothX * 0.25;
      reactorGroup.position.y = baseY - state.smoothScroll * 1.1 + Math.sin(elapsed * 0.55) * 0.14;

      accentGroup.rotation.y = elapsed * 0.14 + state.smoothScroll * 1.2;
      accentGroup.rotation.x = elapsed * 0.09;
      accentGroup.position.y = -3.1 + Math.cos(elapsed * 0.45) * 0.2 - state.smoothScroll * 1.4;

      particles.rotation.y = elapsed * 0.02 + state.smoothX * 0.03;
      particles.position.y = -state.smoothScroll * 2.4;

      gridTex.offset.y = (elapsed * 0.04 + state.smoothScroll * 0.6) % 1;

      for (let i = 0; i < nodeCount; i++) {
        const a = nodeAngles[i] + elapsed * (0.14 + (i % 3) * 0.04);
        const r = nodeRadii[i];
        const t = nodeTilts[i];
        _dummy.position.set(
          Math.cos(a) * r,
          Math.sin(t + elapsed * 0.25) * 0.85,
          Math.sin(a) * r
        );
        const s = 0.65 + (i % 4) * 0.14;
        _dummy.scale.set(s, s, s);
        _dummy.rotation.set(a, a * 0.7, 0);
        _dummy.updateMatrix();
        nodeInstances.setMatrixAt(i, _dummy.matrix);
      }
      nodeInstances.instanceMatrix.needsUpdate = true;
    }

    if (prefersReducedMotion) {
      updateScene(performance.now());
      renderer.render(scene, camera);
    } else {
      const tick = () => {
        if (isDisposed) return;
        if (!state.contextLost) {
          updateScene(performance.now());
          renderer.render(scene, camera);
        }
        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      };
      tick();
    }

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);

      envTarget.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      innerWireGeo.dispose();
      innerWireMat.dispose();
      ringAGeo.dispose();
      ringAMat.dispose();
      ringBGeo.dispose();
      ringBMat.dispose();
      ringCGeo.dispose();
      ringCMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      accentGeo.dispose();
      accentMat.dispose();
      accentFrameGeo.dispose();
      accentFrameMat.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      gridTex.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      particleTex.dispose();
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      data-testid="cyber-scene-backdrop"
      aria-hidden="true"
    >
      <div
        ref={mountRef}
        className={`h-full w-full ${webglFallback ? 'hidden' : 'block'}`}
      />
      {/* Fallback ambient gradient when WebGL is unavailable */}
      {webglFallback && (
        <div
          className="h-full w-full"
          style={{
            background:
              'radial-gradient(circle at 75% 30%, rgba(139, 92, 246, 0.22), transparent 42%), radial-gradient(circle at 20% 70%, rgba(0, 212, 255, 0.16), transparent 45%), #05070d',
          }}
        />
      )}
      {/* Readability vignette so typography always maintains WCAG AA contrast */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 48% 34%, rgba(5, 7, 13, 0.42) 0%, rgba(5, 7, 13, 0.68) 65%, rgba(5, 7, 13, 0.9) 100%)',
        }}
      />
    </div>
  );
}
