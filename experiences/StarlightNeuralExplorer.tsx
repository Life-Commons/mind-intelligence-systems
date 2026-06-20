import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ModuleData {
  name: string;
  badge: string;
  file: string;
  color: string;
  textColor: string;
  repo: string;
  desc: string;
  caps: string[];
  pos: [number, number, number];
}

interface StarlightNeuralExplorerProps {
  particleCount?: number;
  interactive?: boolean;
}

const MODULES_DB: Record<string, ModuleData> = {
  attention: {
    name: 'Attention',
    badge: '01 • Executive Lobe',
    file: 'models/human-mind/attention.md',
    color: 'rgba(34, 211, 238, 0.1)',
    textColor: '#22d3ee',
    repo: 'https://github.com/frankxai/agentic-mind-os',
    desc: 'The selector and filtering gateway of the human mind model. Directs incoming data, feeds the daily task prioritizer, and drives active focus workflows.',
    caps: ['mind-cartographer.agent', '01_Daily capture vault structure', 'Active recall generator skill'],
    pos: [0, 0.6, 1.1]
  },
  memory: {
    name: 'Memory',
    badge: '02 • Storage Lobe',
    file: 'models/human-mind/memory.md',
    color: 'rgba(52, 211, 153, 0.1)',
    textColor: '#34d399',
    repo: 'https://github.com/frankxai/awesome-mind-agent-skills',
    desc: 'Long-term encoding, concept semantic links, and retrieval governors. Feeds the personal canonical knowledge vault and schedules active spaced reviews.',
    caps: ['memory-governor.agent', 'personal-canon-builder skill', 'vault-template/03_Concepts'],
    pos: [-0.8, -0.15, 0.2]
  },
  emotion: {
    name: 'Emotion',
    badge: '03 • Affective Lobe',
    file: 'models/human-mind/emotion.md',
    color: 'rgba(244, 63, 94, 0.1)',
    textColor: '#f43f5e',
    repo: 'https://github.com/frankxai/psychology-research-intelligence-system',
    desc: 'Emotional regulation and affective state mapping. Essential for parsing qualitative psychometrics and structuring human-centric communication tunnels.',
    caps: ['psychometrics-check validation skill', 'construct-mapper.agent', 'qualitative-analysis-agent'],
    pos: [0.7, -0.25, 0.3]
  },
  consciousness: {
    name: 'Consciousness',
    badge: '04 • Integration Core',
    file: 'models/human-mind/consciousness.md',
    color: 'rgba(167, 139, 250, 0.1)',
    textColor: '#a78bfa',
    repo: 'https://github.com/frankxai/mind-intelligence-systems',
    desc: 'The integration layer of the entire swarm. Holds the registry, maps dependencies in the repo-mesh structure, and defines overall governance constraints.',
    caps: ['repo-mesh.yaml dependency graph', 'AGENTS.md runtime governance', 'Human Mind Model shared ontology'],
    pos: [0, 0, 0]
  }
};

export const StarlightNeuralExplorer: React.FC<StarlightNeuralExplorerProps> = ({
  particleCount = 3500,
  interactive = true
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeModule, setActiveModule] = useState<string | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const container = mountRef.current;
    
    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const brainGroup = new THREE.Group();
    scene.add(brainGroup);

    // Lights
    const ambient = new THREE.AmbientLight(0x0f172a, 0.8);
    scene.add(ambient);
    
    const pointLight1 = new THREE.PointLight(0x22d3ee, 1.5, 30);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xa78bfa, 1.5, 30);
    pointLight2.position.set(-5, -5, 5);
    scene.add(pointLight2);

    // Geometry Generation
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      
      let rx = 1.6 + 0.22 * Math.sin(phi * 3.0) * Math.cos(theta * 4.0);
      let ry = 1.15 + 0.12 * Math.cos(phi * 2.0);
      let rz = 1.3 + 0.18 * Math.sin(phi * 2.5);
      
      const hemisphereSign = Math.random() > 0.5 ? 1 : -1;
      let x = rx * Math.sin(phi) * Math.cos(theta);
      let y = ry * Math.cos(phi);
      let z = rz * Math.sin(phi) * Math.sin(theta);
      
      if (y < -0.2) {
        x *= 0.65;
        z *= 0.75;
        y -= 0.12;
      } else {
        x += hemisphereSign * 0.06;
        if (z > 0.3) {
          x *= 0.95;
          y *= 1.05;
        }
      }
      
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      
      const mixRatio = (y + 1.2) / 2.4;
      colors[i * 3] = mixRatio * 0.45 + 0.1;
      colors[i * 3 + 1] = 0.8;
      colors[i * 3 + 2] = 0.95 - mixRatio * 0.25;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Glow Canvas Texture
    const canvasMaterial = document.createElement('canvas');
    canvasMaterial.width = 16;
    canvasMaterial.height = 16;
    const ctx = canvasMaterial.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 16, 16);
    }
    
    const texture = new THREE.CanvasTexture(canvasMaterial);

    const material = new THREE.PointsMaterial({
      size: 0.038,
      vertexColors: true,
      map: texture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const brainParticles = new THREE.Points(geometry, material);
    brainGroup.add(brainParticles);

    // Neural fiber lines
    const linePositions: number[] = [];
    const lineColors: number[] = [];
    const posArr = geometry.attributes.position.array as Float32Array;

    for (let i = 0; i < particleCount; i += 22) {
      const x1 = posArr[i * 3];
      const y1 = posArr[i * 3 + 1];
      const z1 = posArr[i * 3 + 2];
      
      for (let j = i + 1; j < i + 100; j += 30) {
        if (j >= particleCount) continue;
        const x2 = posArr[j * 3];
        const y2 = posArr[j * 3 + 1];
        const z2 = posArr[j * 3 + 2];
        
        const d = Math.sqrt((x1-x2)**2 + (y1-y2)**2 + (z1-z2)**2);
        if (d < 0.55) {
          linePositions.push(x1, y1, z1, x2, y2, z2);
          lineColors.push(0.14, 0.83, 0.93, 0.05, 0.65, 0.93);
        }
      }
    }

    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    lineGeometry.setAttribute('color', new THREE.Float32BufferAttribute(lineColors, 3));

    const lineMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.12,
      blending: THREE.AdditiveBlending
    });

    const brainLines = new THREE.LineSegments(lineGeometry, lineMaterial);
    brainGroup.add(brainLines);

    // Marker Mesh Items
    const markerGroup = new THREE.Group();
    brainGroup.add(markerGroup);
    const markerMeshes: THREE.Mesh[] = [];

    Object.entries(MODULES_DB).forEach(([key, val]) => {
      const geom = new THREE.SphereGeometry(0.08, 16, 16);
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(val.textColor),
        transparent: true,
        opacity: 0.8
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.set(...val.pos);
      mesh.userData = { id: key };
      
      const ringGeom = new THREE.RingGeometry(0.11, 0.13, 16);
      const ringMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(val.textColor),
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.35
      });
      const ring = new THREE.Mesh(ringGeom, ringMat);
      mesh.add(ring);
      
      markerGroup.add(mesh);
      markerMeshes.push(mesh);
    });

    // Resize Handler
    const handleResize = () => {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      
      brainGroup.rotation.y += 0.04 * delta;
      
      markerMeshes.forEach(m => {
        const pulse = 1 + 0.12 * Math.sin(Date.now() * 0.0035);
        m.scale.set(pulse, pulse, pulse);
        if (m.children[0]) {
          m.children[0].rotation.z += 0.3 * delta;
        }
      });

      renderer.render(scene, camera);
    };
    animate();

    // Raycaster Interaction
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handleCanvasClick = (event: MouseEvent) => {
      if (!interactive) return;

      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(markerGroup.children);

      if (intersects.length > 0) {
        const target = intersects[0].object;
        const id = target.userData.id;
        if (id) {
          setActiveModule(id);
          
          // Camera pan toward target pos
          const val = MODULES_DB[id];
          if (val) {
            // Camera lerp
            camera.position.set(val.pos[0] * 1.5, val.pos[1] * 1.5, val.pos[2] + 1.5);
            camera.lookAt(new THREE.Vector3(...val.pos));
          }
        }
      }
    };

    container.addEventListener('click', handleCanvasClick);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('click', handleCanvasClick);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [particleCount, interactive]);

  const activeModuleData = activeModule ? MODULES_DB[activeModule] : null;

  return (
    <div className="relative w-full h-[650px] bg-slate-950 rounded-[2.5rem] border border-slate-900 overflow-hidden flex flex-col lg:flex-row">
      
      {/* 3D Canvas side */}
      <div 
        ref={mountRef} 
        className="w-full lg:w-3/5 h-2/3 lg:h-full cursor-pointer relative"
      >
        <div className="absolute top-6 left-6 z-10 pointer-events-none">
          <span className="text-[10px] font-mono tracking-widest text-cyan-400 bg-cyan-950/40 border border-cyan-800/30 px-3 py-1 rounded-full uppercase">
            Interactive WebGL Point Cloud
          </span>
        </div>
      </div>

      {/* Info Panel side */}
      <div className="w-full lg:w-2/5 h-1/3 lg:h-full bg-slate-950/80 border-t lg:border-t-0 lg:border-l border-slate-900 p-8 flex flex-col justify-center">
        {!activeModuleData ? (
          <div className="text-center py-8">
            <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto mb-4 text-cyan-400">
              ⚡
            </div>
            <h4 className="font-semibold text-white mb-1">Click a marker in 3D</h4>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              Select one of the glowing nodes within the 3D neural grid to inspect cognitive modules.
            </p>
          </div>
        ) : (
          <div className="animate-fadeIn">
            <div className="flex items-center justify-between pb-3 border-b border-slate-900 mb-6">
              <div>
                <span 
                  className="px-3 py-0.5 text-[10px] font-mono rounded-full uppercase"
                  style={{ backgroundColor: activeModuleData.color, color: activeModuleData.textColor }}
                >
                  {activeModuleData.badge}
                </span>
                <h3 className="text-2xl font-bold text-white mt-2 font-display">{activeModuleData.name}</h3>
              </div>
              <span className="text-[10px] text-slate-500 font-mono">{activeModuleData.file}</span>
            </div>
            
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              {activeModuleData.desc}
            </p>

            <div className="mb-6">
              <div className="text-[10px] tracking-wider uppercase text-slate-500 font-mono mb-2">Capabilities</div>
              <div className="space-y-2">
                {activeModuleData.caps.map((cap, i) => (
                  <div key={i} className="text-xs px-3 py-2.5 rounded-xl border border-slate-900 bg-slate-950 flex items-center text-slate-300">
                    <span className="mr-2" style={{ color: activeModuleData.textColor }}>→</span>
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-x-3">
              <a 
                href={activeModuleData.repo} 
                target="_blank" 
                rel="noreferrer"
                className="flex-1 text-center py-3 bg-white hover:bg-slate-100 text-slate-950 rounded-xl text-xs font-semibold tracking-wide transition-all"
              >
                OPEN REPO ON GITHUB
              </a>
              <button 
                onClick={() => setActiveModule(null)}
                className="px-4 py-3 border border-slate-800 hover:bg-slate-900 text-slate-400 hover:text-white rounded-xl text-xs"
              >
                Reset
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
