import * as THREE from "three";
import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import {
  BallCollider,
  Physics,
  RigidBody,
  CylinderCollider,
  RapierRigidBody,
} from "@react-three/rapier";
import "./styles/TechStack.css";

const textureLoader = new THREE.TextureLoader();

type ToolInfo = {
  url: string;
  name: string;
  category: string;
  desc: string;
};

const toolsList: ToolInfo[] = [
  {
    url: "/images/innovus.webp",
    name: "Cadence Innovus",
    category: "Place & Route",
    desc: "Hierarchical block floorplanning, low-skew CTS & detail routing on advanced nodes.",
  },
  {
    url: "/images/primetime.webp",
    name: "Synopsys PrimeTime",
    category: "Signoff STA",
    desc: "Golden signoff MCMM static timing analysis, 5GHz timing closure & ECO fixes.",
  },
  {
    url: "/images/calibre.webp",
    name: "Siemens Calibre",
    category: "Physical Verification",
    desc: "Tape-out signoff DRC, LVS, PERC electrical rule checks & antenna resolution.",
  },
  {
    url: "/images/voltus.webp",
    name: "Cadence Voltus",
    category: "Power Integrity",
    desc: "Full-chip static & dynamic IR drop analysis, electromigration (EM) signoff.",
  },
  {
    url: "/images/redhawk.webp",
    name: "Ansys RedHawk",
    category: "Rail Analysis",
    desc: "Sub-5nm transient IR drop validation and low-resistance power grid optimization.",
  },
  {
    url: "/images/fusion_compiler.webp",
    name: "Synopsys Fusion Compiler",
    category: "RTL-to-GDSII",
    desc: "Unified synthesis, optimization, clock tree synthesis, and P&R physical closure.",
  },
  {
    url: "/images/design_compiler.webp",
    name: "Synopsys Design Compiler",
    category: "Logic Synthesis",
    desc: "RTL logic synthesis, SDC constraints optimization, and netlist generation.",
  },
  {
    url: "/images/genus.webp",
    name: "Cadence Genus",
    category: "Synthesis Solution",
    desc: "High-capacity logic synthesis & datapath optimization for high-speed IP blocks.",
  },
  {
    url: "/images/icv.webp",
    name: "Synopsys ICV",
    category: "In-Design Verification",
    desc: "Automated DRC/LVS in-design physical verification during layout iterations.",
  },
  {
    url: "/images/lec.webp",
    name: "Cadence Conformal LEC",
    category: "Formal Verification",
    desc: "Logic equivalence checking between RTL, synthesized, and ECO netlists.",
  },
  {
    url: "/images/dso_ai.webp",
    name: "Synopsys DSO.ai",
    category: "AI Optimization",
    desc: "Reinforcement learning for autonomous silicon design space & PPA convergence.",
  },
  {
    url: "/images/python.webp",
    name: "Python Automation",
    category: "EDA Scripting",
    desc: "Custom flow scripts, report parsers, ECO generation, and runtime reduction.",
  },
  {
    url: "/images/tcl.webp",
    name: "TCL EDA Scripting",
    category: "Tool Automation",
    desc: "Command scripts, timing reports parsing, and tool hooks for Synopsys & Cadence.",
  },
  {
    url: "/images/shell.webp",
    name: "Linux / Shell",
    category: "Cluster Environment",
    desc: "High-throughput cluster batch execution, LSF scheduling, and EDA environment setup.",
  },
  {
    url: "/images/sta.webp",
    name: "Static Timing Analysis",
    category: "Methodology",
    desc: "Sub-nanosecond timing closure across extreme PVT corners, skew & slew budgets.",
  },
  {
    url: "/images/pnr.webp",
    name: "Place & Route",
    category: "Core Specialization",
    desc: "End-to-end floorplan, power grid, CTS, routing, and signoff for Tier-1 customers.",
  },
  {
    url: "/images/drc_lvs.webp",
    name: "DRC / LVS / PERC",
    category: "Signoff Verification",
    desc: "Zero waivers, clean physical and electrical rules across TSMC, GF, and Samsung.",
  },
  {
    url: "/images/finfet.webp",
    name: "FinFET (2nm / 3nm / 5nm)",
    category: "Advanced Nodes",
    desc: "RTL-to-GDSII closure for N2P, N3P, and N5 advanced FinFET process architectures.",
  },
  {
    url: "/images/fd-soi.webp",
    name: "GF 22FDX FD-SOI",
    category: "Planar Technology",
    desc: "Hierarchical low-power block closure with back-biasing and dense memory wrappers.",
  },
];

const sphereGeometry = new THREE.SphereGeometry(1, 24, 24);

const spheres = [...Array(20)].map((_, i) => ({
  scale: [0.75, 0.95, 0.85, 1.05, 0.9][i % 5],
  toolIndex: i % toolsList.length,
}));

type SphereProps = {
  vec?: THREE.Vector3;
  scale: number;
  r?: typeof THREE.MathUtils.randFloatSpread;
  material: THREE.MeshPhysicalMaterial;
  isActive: boolean;
  toolInfo: ToolInfo;
  onHover: (info: ToolInfo | null) => void;
};

function SphereGeo({
  vec = new THREE.Vector3(),
  scale,
  r = THREE.MathUtils.randFloatSpread,
  material,
  isActive,
  toolInfo,
  onHover,
}: SphereProps) {
  const api = useRef<RapierRigidBody | null>(null);

  useFrame((_state, delta) => {
    if (!isActive || !api.current) return;
    delta = Math.min(0.05, delta);
    const impulse = vec
      .copy(api.current.translation())
      .normalize()
      .multiply(
        new THREE.Vector3(
          -45 * delta * scale,
          -130 * delta * scale,
          -45 * delta * scale
        )
      );

    api.current.applyImpulse(impulse, true);
  });

  const handleClick = (e: any) => {
    e.stopPropagation();
    if (api.current) {
      const upwardForce = (50 + Math.random() * 30) * scale;
      const horizontalForceX = (Math.random() - 0.5) * 60 * scale;
      const horizontalForceZ = (Math.random() - 0.5) * 60 * scale;
      api.current.applyImpulse(
        new THREE.Vector3(horizontalForceX, upwardForce, horizontalForceZ),
        true
      );
    }
  };

  return (
    <RigidBody
      linearDamping={0.8}
      angularDamping={0.2}
      friction={0.25}
      position={[r(18), r(18) - 22, r(18) - 8]}
      ref={api}
      colliders={false}
    >
      <BallCollider args={[scale]} />
      <CylinderCollider
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 1.15 * scale]}
        args={[0.15 * scale, 0.25 * scale]}
      />
      <mesh
        castShadow
        receiveShadow
        scale={scale}
        geometry={sphereGeometry}
        material={material}
        rotation={[0.3, 1, 1]}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(toolInfo);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          onHover(null);
        }}
        onPointerDown={handleClick}
      />
    </RigidBody>
  );
}

type PointerProps = {
  vec?: THREE.Vector3;
  isActive: boolean;
};

function Pointer({ vec = new THREE.Vector3(), isActive }: PointerProps) {
  const ref = useRef<RapierRigidBody>(null);

  useFrame(({ pointer, viewport }) => {
    if (!isActive || !ref.current) return;
    const targetVec = vec.lerp(
      new THREE.Vector3(
        (pointer.x * viewport.width) / 2,
        (pointer.y * viewport.height) / 2,
        0
      ),
      0.2
    );
    ref.current.setNextKinematicTranslation(targetVec);
  });

  return (
    <RigidBody
      position={[100, 100, 100]}
      type="kinematicPosition"
      colliders={false}
      ref={ref}
    >
      <BallCollider args={[2.0]} />
    </RigidBody>
  );
}

const TechStack = () => {
  const techRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [hoveredTool, setHoveredTool] = useState<ToolInfo | null>(null);

  // High performance IntersectionObserver: only activate physics and rendering when visible
  useEffect(() => {
    const el = techRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsActive(entry.isIntersecting);
      },
      { rootMargin: "150px" }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  const materials = useMemo(() => {
    return toolsList.map((tool) => {
      const texture = textureLoader.load(tool.url);
      return new THREE.MeshPhysicalMaterial({
        map: texture,
        emissive: "#042c44",
        emissiveMap: texture,
        emissiveIntensity: 0.35,
        metalness: 0.7,
        roughness: 0.25,
        clearcoat: 0.8,
        clearcoatRoughness: 0.15,
      });
    });
  }, []);

  return (
    <div className="techstack" ref={techRef}>
      <div className="tech-header">
        <h2>
          My <span>Skill Sets</span>
        </h2>
        <div className="tech-subtitle">
          EDA Signoff Tools & Silicon Technologies
        </div>
      </div>

      <Canvas
        dpr={[1, 1.5]}
        frameloop={isActive ? "always" : "demand"}
        shadows={false}
        gl={{ alpha: true, stencil: false, depth: true, antialias: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 20], fov: 32.5, near: 1, far: 80 }}
        onCreated={(state) => (state.gl.toneMappingExposure = 1.4)}
        className="tech-canvas"
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[10, 15, 10]} intensity={1.5} color="#e0f2fe" />
        <directionalLight position={[-10, -5, -5]} intensity={0.8} color="#5eead4" />
        <Physics gravity={[0, 0, 0]}>
          <Pointer isActive={isActive} />
          {spheres.map((props, i) => {
            const tool = toolsList[props.toolIndex];
            return (
              <SphereGeo
                key={i}
                scale={props.scale}
                material={materials[props.toolIndex]}
                isActive={isActive}
                toolInfo={tool}
                onHover={setHoveredTool}
              />
            );
          })}
        </Physics>
        <Environment
          files="/models/char_enviorment.hdr"
          environmentIntensity={0.5}
          environmentRotation={[0, 4, 2]}
        />
      </Canvas>

      {/* Interactive Glassmorphism Silicon HUD */}
      <div className="tech-hud">
        {hoveredTool ? (
          <div className="tech-hud-active">
            <div className="tech-hud-header">
              <span className="tech-hud-badge">{hoveredTool.category}</span>
              <span className="tech-hud-name">{hoveredTool.name}</span>
            </div>
            <p className="tech-hud-desc">{hoveredTool.desc}</p>
          </div>
        ) : (
          <div className="tech-hud-idle">
            <span className="tech-hud-dot"></span>
            <span>Hover or click silicon spheres to inspect EDA tools & expertise</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TechStack;
