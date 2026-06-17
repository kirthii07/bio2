import React, { useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Html } from '@react-three/drei';
import { Cpu, Info, Activity, Database, Hammer, LayoutGrid, Box } from 'lucide-react';
import PlantSchematic from './PlantSchematic';

// Animated Gas particles flowing in pipes
function PipeParticles({ count = 25, color = "#00FF9D" }) {
  const points = useRef();
  const particles = React.useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        x: -1.5 + Math.random() * 3.0,
        y: 0.5 + (Math.random() - 0.5) * 0.05,
        z: 0 + (Math.random() - 0.5) * 0.05,
        speed: 0.01 + Math.random() * 0.015
      });
    }
    return arr;
  }, [count]);

  useFrame(() => {
    if (points.current) {
      const positionAttribute = points.current.geometry.attributes.position;
      for (let i = 0; i < count; i++) {
        particles[i].x += particles[i].speed;
        if (particles[i].x > 1.5) {
          particles[i].x = -1.5;
        }
        positionAttribute.setX(i, particles[i].x);
        positionAttribute.setY(i, particles[i].y);
        positionAttribute.setZ(i, particles[i].z);
      }
      positionAttribute.needsUpdate = true;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[new Float32Array(count * 3), 3]}
        />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.08} transparent opacity={0.8} />
    </points>
  );
}

// 3D Scene Elements
function Scene({ telemetry, onSelectComponent, selectedComponent }) {
  const groupRef = useRef();

  useFrame(({ clock }) => {
    if (groupRef.current && !selectedComponent) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      <gridHelper args={[15, 15, "#00E5FF", "#1e293b"]} position={[0, -1, 0]} opacity={0.25} transparent />

      {/* 1. Digester Tank */}
      <group position={[-1.5, 0, 0]} onClick={(e) => { e.stopPropagation(); onSelectComponent('digester'); }}>
        <mesh>
          <cylinderGeometry args={[0.9, 0.9, 1.4, 32]} />
          <meshPhysicalMaterial
            color="#0f172a"
            transparent
            opacity={0.65}
            roughness={0.1}
            metalness={0.9}
            clearcoat={1.0}
            emissive="#00E5FF"
            emissiveIntensity={selectedComponent === 'digester' ? 0.45 : 0.08}
          />
        </mesh>
        <mesh>
          <cylinderGeometry args={[0.91, 0.91, 1.41, 16, 4]} />
          <meshBasicMaterial color="#00E5FF" wireframe opacity={0.25} transparent />
        </mesh>
        <Html position={[0, 0.9, 0]} center>
          <div className="bg-slate-950/90 border border-neon-cyan/40 px-2 py-0.5 rounded text-[8px] font-mono text-neon-cyan whitespace-nowrap shadow-md select-none pointer-events-none">
            [01] ANAEROBIC_DIGESTER
          </div>
        </Html>
      </group>

      {/* 2. Gas Holder Dome */}
      <group position={[-1.5, 0.7, 0]} onClick={(e) => { e.stopPropagation(); onSelectComponent('gasDome'); }}>
        <mesh>
          <sphereGeometry args={[0.9, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshPhysicalMaterial
            color="#0f172a"
            transparent
            opacity={0.5}
            roughness={0.2}
            emissive="#00FF9D"
            emissiveIntensity={selectedComponent === 'gasDome' ? 0.5 : 0.15}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.91, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshBasicMaterial color="#00FF9D" wireframe opacity={0.25} transparent />
        </mesh>
        <Html position={[0, 0.6, 0]} center>
          <div className="bg-slate-950/90 border border-neon-green/40 px-2 py-0.5 rounded text-[8px] font-mono text-neon-green whitespace-nowrap shadow-md select-none pointer-events-none">
            [02] GAS_DOME
          </div>
        </Html>
      </group>

      {/* 3. Scrubber Unit */}
      <group position={[1.5, 0.1, 0]} onClick={(e) => { e.stopPropagation(); onSelectComponent('scrubber'); }}>
        <mesh>
          <cylinderGeometry args={[0.4, 0.4, 1.6, 32]} />
          <meshPhysicalMaterial
            color="#0f172a"
            transparent
            opacity={0.7}
            roughness={0.1}
            emissive="#FFC107"
            emissiveIntensity={selectedComponent === 'scrubber' ? 0.45 : 0.08}
          />
        </mesh>
        <mesh>
          <cylinderGeometry args={[0.41, 0.41, 1.61, 8, 8]} />
          <meshBasicMaterial color="#FFC107" wireframe opacity={0.25} transparent />
        </mesh>
        <Html position={[0, 1.0, 0]} center>
          <div className="bg-slate-950/90 border border-neon-yellow/40 px-2 py-0.5 rounded text-[8px] font-mono text-neon-yellow whitespace-nowrap shadow-md select-none pointer-events-none">
            [03] SCALPER_SCRUBBER
          </div>
        </Html>
      </group>

      {/* 4. Pipelines */}
      <group position={[0, 0.5, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.06, 0.06, 3.0, 16]} />
          <meshPhysicalMaterial
            color="#1e293b"
            roughness={0.4}
            emissive="#00E5FF"
            emissiveIntensity={0.05}
          />
        </mesh>
        <PipeParticles count={20} color="#00FF9D" />
      </group>

      {/* 5. Sensor Nodes */}
      <mesh position={[-1.5, 0.2, 0.95]} onClick={(e) => { e.stopPropagation(); onSelectComponent('sensorP1'); }}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshBasicMaterial color="#00E5FF" />
        <Html position={[0, 0.15, 0]} center>
          <div className="bg-slate-950/95 border border-neon-cyan/50 text-[7px] font-mono px-1 text-neon-cyan rounded select-none pointer-events-none animate-pulse">
            SEN_P1
          </div>
        </Html>
      </mesh>

      <mesh position={[-1.5, 1.1, 0.2]} onClick={(e) => { e.stopPropagation(); onSelectComponent('sensorP2'); }}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshBasicMaterial color="#FF4D4D" />
        <Html position={[0, 0.15, 0]} center>
          <div className="bg-slate-950/95 border border-neon-red/50 text-[7px] font-mono px-1 text-neon-red rounded select-none pointer-events-none animate-pulse">
            SEN_P2
          </div>
        </Html>
      </mesh>

      <mesh position={[1.5, 0.4, 0.45]} onClick={(e) => { e.stopPropagation(); onSelectComponent('sensorScrubber'); }}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshBasicMaterial color="#FFC107" />
        <Html position={[0, 0.15, 0]} center>
          <div className="bg-slate-950/95 border border-neon-yellow/50 text-[7px] font-mono px-1 text-neon-yellow rounded select-none pointer-events-none animate-pulse">
            SEN_SCRUB
          </div>
        </Html>
      </mesh>
    </group>
  );
}

export default function DigitalTwin({ telemetry }) {
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [viewMode, setViewMode] = useState('2d'); // '2d' | '3d'

  const getComponentInfo = (comp) => {
    switch (comp) {
      case 'digester':
        return {
          title: 'ANAEROBIC DIGESTER TANK [01]',
          status: 'STABLE - MESOPHILIC',
          details: [
            { label: 'Digestion Temp', value: `${telemetry.temperature.toFixed(1)} °C` },
            { label: 'Slurry pH Index', value: telemetry.ph.toFixed(2) },
            { label: 'Volatile Acids', value: '4,150 mg/L' },
            { label: 'Organic Load Rate', value: '3.4 kg/m³d' }
          ]
        };
      case 'gasDome':
        return {
          title: 'GAS HOLDER DOME [02]',
          status: 'CAPACITY NOMINAL',
          details: [
            { label: 'Gas Accumulation', value: '23.49 m³' },
            { label: 'Purity CH₄', value: `${telemetry.methane.toFixed(1)} %` },
            { label: 'Volume level', value: `${(telemetry.p2 * 23).toFixed(1)}%` },
            { label: 'H₂S content', value: '185 ppm' }
          ]
        };
      case 'scrubber':
        return {
          title: 'DESULFURIZATION SCRUBBER [03]',
          status: 'EFFICIENT - 92% LIFE',
          details: [
            { label: 'H₂S reduction', value: '99.4%' },
            { label: 'Water Flow rate', value: '1.2 L/min' },
            { label: 'Pressure Drop', value: '0.12 bar' },
            { label: 'Media saturation', value: '23%' }
          ]
        };
      case 'sensorP1':
        return {
          title: 'TELEMETRY TRANSGRESSOR SEN_P1',
          status: 'ACTIVE - TRANSMITTING',
          details: [
            { label: 'P1 pressure', value: `${telemetry.p1.toFixed(2)} bar` },
            { label: 'Current Output', value: '12.4 mA' },
            { label: 'Calibration due', value: '180 days' }
          ]
        };
      case 'sensorP2':
        return {
          title: 'TELEMETRY TRANSGRESSOR SEN_P2',
          status: 'ACTIVE - TRANSMITTING',
          details: [
            { label: 'P2 pressure', value: `${telemetry.p2.toFixed(2)} bar` },
            { label: 'Current Output', value: '11.8 mA' },
            { label: 'Calibration due', value: '122 days' }
          ]
        };
      case 'sensorScrubber':
        return {
          title: 'SCRUBBER SENSOR NODE SEN_SCRUB',
          status: 'ACTIVE - TRANSMITTING',
          details: [
            { label: 'Telemetry stream', value: 'pH / P purity' },
            { label: 'Power source', value: 'BATTERY_98%' },
            { label: 'Network RSSI', value: '-64 dBm' }
          ]
        };
      default:
        return null;
    }
  };

  const activeInfo = getComponentInfo(selectedComponent);

  return (
    <div className="glass-panel w-full h-full flex flex-col relative overflow-hidden tech-border shadow-2xl bg-biovolt-glass/40">

      {/* Header bar */}
      <div className="h-10 border-b border-slate-800 flex items-center justify-between px-4 bg-slate-950/70 shrink-0">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-neon-cyan animate-pulse" />
          <span className="text-[10px] font-mono tracking-widest text-slate-300 uppercase">
            {viewMode === '2d' ? '2D INTERACTIVE PLANT SCHEMATIC' : '3D DIGITAL TWIN CORE MODELING'}
          </span>
        </div>

        {/* View toggle buttons */}
        <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded p-0.5">
          <button
            onClick={() => setViewMode('2d')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded text-[9px] font-mono tracking-widest uppercase transition-all ${
              viewMode === '2d'
                ? 'bg-neon-cyan/20 border border-neon-cyan/50 text-neon-cyan'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <LayoutGrid className="w-3 h-3" />
            2D PLANT
          </button>
          <button
            onClick={() => { setViewMode('3d'); setSelectedComponent(null); }}
            className={`flex items-center gap-1.5 px-3 py-1 rounded text-[9px] font-mono tracking-widest uppercase transition-all ${
              viewMode === '3d'
                ? 'bg-neon-green/20 border border-neon-green/50 text-neon-green'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Box className="w-3 h-3" />
            3D TWIN
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 relative min-h-0 bg-gradient-to-b from-slate-950 to-slate-900/40">

        {/* ── 2D PLANT SCHEMATIC VIEW ── */}
        {viewMode === '2d' && (
          <PlantSchematic telemetry={telemetry} />
        )}

        {/* ── 3D DIGITAL TWIN VIEW ── */}
        {viewMode === '3d' && (
          <>
            {/* Instruction badge */}
            <div className="absolute top-3 left-3 z-10 bg-slate-950/80 border border-slate-800 text-[8px] font-mono p-1.5 rounded flex items-center gap-1.5 pointer-events-none tracking-wider text-slate-400">
              <Info className="w-3 h-3 text-neon-cyan" />
              DRAG TO ROTATE | CLICK COMPONENT FOR FLOATING TELEMETRY
            </div>

            <Canvas camera={{ position: [0, 2.5, 4.5], fov: 45 }}>
              <ambientLight intensity={0.6} />
              <directionalLight position={[5, 10, 5]} intensity={0.9} />
              <pointLight position={[-5, 5, -5]} color="#00FF9D" intensity={0.5} />
              <pointLight position={[5, 5, 5]} color="#00E5FF" intensity={0.5} />
              <Stars radius={100} depth={50} count={600} factor={4} saturation={0.5} fade speed={1} />
              <Scene
                telemetry={telemetry}
                selectedComponent={selectedComponent}
                onSelectComponent={setSelectedComponent}
              />
              <OrbitControls
                enableZoom={true}
                maxPolarAngle={Math.PI / 2 + 0.1}
                minDistance={2.5}
                maxDistance={8}
                enableDamping
              />
            </Canvas>

            {/* Floating metrics popup */}
            {activeInfo && (
              <div className="absolute bottom-4 right-4 z-10 glass-panel border border-neon-cyan/50 p-4 max-w-xs shadow-glow-cyan bg-slate-950/95 font-mono">
                <div className="flex items-center justify-between border-b border-neon-cyan/30 pb-1.5 mb-2">
                  <span className="text-[10px] font-bold text-white tracking-widest">{activeInfo.title}</span>
                  <button
                    onClick={() => setSelectedComponent(null)}
                    className="text-[8px] text-slate-400 hover:text-neon-red border border-slate-800 px-1 rounded transition-colors ml-4"
                  >
                    CLOSE
                  </button>
                </div>

                <div className="text-[9px] text-neon-cyan tracking-wider flex items-center gap-1 mb-2 font-semibold">
                  <Activity className="w-2.5 h-2.5" />
                  STATUS: {activeInfo.status}
                </div>

                <div className="space-y-1.5">
                  {activeInfo.details.map((detail, idx) => (
                    <div key={idx} className="flex justify-between items-center text-[9px] border-b border-slate-900/60 pb-1">
                      <span className="text-slate-400">{detail.label}</span>
                      <span className="text-white font-semibold">{detail.value}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => alert(`Initiating manual diagnostic on ${activeInfo.title}`)}
                    className="flex-1 py-1 bg-slate-900 border border-slate-800 hover:border-neon-cyan/60 hover:bg-neon-cyan/10 text-[8px] text-slate-300 hover:text-neon-cyan tracking-widest text-center transition-all flex items-center justify-center gap-1"
                  >
                    <Cpu className="w-2.5 h-2.5" /> DIAGNOSTIC
                  </button>
                  <button
                    onClick={() => alert(`Ordering maintenance work order for ${activeInfo.title}`)}
                    className="flex-1 py-1 bg-slate-900 border border-slate-800 hover:border-neon-yellow/60 hover:bg-neon-yellow/10 text-[8px] text-slate-300 hover:text-neon-yellow tracking-widest text-center transition-all flex items-center justify-center gap-1"
                  >
                    <Hammer className="w-2.5 h-2.5" /> REPORT ISSUE
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
