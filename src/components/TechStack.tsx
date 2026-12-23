import * as THREE from "three";
import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { EffectComposer, N8AO } from "@react-three/postprocessing";
import {
  BallCollider,
  Physics,
  RigidBody,
  CylinderCollider,
  RapierRigidBody,
} from "@react-three/rapier";

import {
  SiPython,
  SiSharp,
  SiCplusplus,
  SiJavascript,
  SiReact,
  SiHtml5,
  SiCss,
  SiDotnet,
  SiFastapi,
  SiJsonwebtokens,
  SiPytorch,
  SiHuggingface,
  SiScikitlearn,
  SiMongodb,
  SiMysql,
  SiGithub,
  SiPostman,
  SiDocker,
  SiGooglecolab,
} from "react-icons/si";

import {
  FaCode,
  FaDesktop,
  FaServer,
  FaBrain,
  FaDatabase,
  FaWrench,
  FaMicrosoft,
  FaCodeBranch,
} from "react-icons/fa6";

import { TbApi, TbDatabaseImport } from "react-icons/tb";

import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./styles/TechStack.css";

// 3D Texture Physics Spheres Setup

const textureLoader = new THREE.TextureLoader();

const imageUrls = [
  "/images/react2.webp",
  "/images/next2.webp",
  "/images/node2.webp",
  "/images/express.webp",
  "/images/mongo.webp",
  "/images/mysql.webp",
  "/images/typescript.webp",
  "/images/javascript.webp",
];

const textures = imageUrls.map((url) => textureLoader.load(url));

const sphereGeometry = new THREE.SphereGeometry(1, 28, 28);

const spheres = [...Array(25)].map(() => ({
  scale: [0.7, 1, 0.8, 1, 1][Math.floor(Math.random() * 5)],
}));

type SphereProps = {
  vec?: THREE.Vector3;
  scale: number;
  r?: typeof THREE.MathUtils.randFloatSpread;
  material: THREE.MeshPhysicalMaterial;
  isActive: boolean;
};

function SphereGeo({
  vec = new THREE.Vector3(),
  scale,
  r = THREE.MathUtils.randFloatSpread,
  material,
  isActive,
}: SphereProps) {
  const api = useRef<RapierRigidBody | null>(null);

  useFrame((_state, delta) => {
    if (!isActive || !api.current) return;

    delta = Math.min(0.1, delta);

    const impulse = vec
      .copy(api.current.translation())
      .normalize()
      .multiply(
        new THREE.Vector3(
          -50 * delta * scale,
          -150 * delta * scale,
          -50 * delta * scale
        )
      );

    api.current.applyImpulse(impulse, true);
  });

  return (
    <RigidBody
      linearDamping={0.75}
      angularDamping={0.15}
      friction={0.2}
      position={[r(20), r(20) - 25, r(20) - 10]}
      ref={api}
      colliders={false}
    >
      <BallCollider args={[scale]} />

      <CylinderCollider
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 1.2 * scale]}
        args={[0.15 * scale, 0.275 * scale]}
      />

      <mesh
        castShadow
        receiveShadow
        scale={scale}
        geometry={sphereGeometry}
        material={material}
        rotation={[0.3, 1, 1]}
      />
    </RigidBody>
  );
}

type PointerProps = {
  vec?: THREE.Vector3;
  isActive: boolean;
};

function Pointer({
  vec = new THREE.Vector3(),
  isActive,
}: PointerProps) {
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
      <BallCollider args={[2]} />
    </RigidBody>
  );
}

// Categorized Tech Data with Icons

const categories = [
  {
    title: "Languages",
    icon: <FaCode />,
    skills: [
      { name: "Python", icon: <SiPython /> },
      { name: "C#", icon: <SiSharp /> },
      { name: "C++", icon: <SiCplusplus /> },
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "SQL", icon: <FaDatabase /> },
    ],
  },
  {
    title: "Frontend",
    icon: <FaDesktop />,
    skills: [
      { name: "React.js", icon: <SiReact /> },
      { name: "HTML5", icon: <SiHtml5 /> },
      { name: "CSS3", icon: <SiCss /> },
    ],
  },
  {
    title: "Backend",
    icon: <FaServer />,
    skills: [
      { name: "ASP.NET Core 8", icon: <SiDotnet /> },
      { name: "FastAPI", icon: <SiFastapi /> },
      { name: "EF Core", icon: <TbDatabaseImport /> },
      { name: "REST APIs", icon: <TbApi /> },
      { name: "JWT Auth", icon: <SiJsonwebtokens /> },
    ],
  },
  {
    title: "AI / ML",
    icon: <FaBrain />,
    skills: [
      { name: "PyTorch", icon: <SiPytorch /> },
      { name: "HuggingFace Transformers", icon: <SiHuggingface /> },
      { name: "Scikit-learn", icon: <SiScikitlearn /> },
      { name: "NLP", icon: <FaBrain /> },
    ],
  },
  {
    title: "Databases",
    icon: <FaDatabase />,
    skills: [
      { name: "SQL Server", icon: <FaMicrosoft /> },
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "MySQL", icon: <SiMysql /> },
    ],
  },
  {
    title: "Tools & Platforms",
    icon: <FaWrench />,
    skills: [
      { name: "Git/GitHub", icon: <SiGithub /> },
      { name: "Postman", icon: <SiPostman /> },
      { name: "VS Code", icon: <FaCodeBranch /> },
      { name: "Docker", icon: <SiDocker /> },
      { name: "Google Colab", icon: <SiGooglecolab /> },
    ],
  },
];

const TechStack = () => {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    const handleScroll = () => {
      const techElem = document.getElementById("techstack");

      if (techElem) {
        const rect = techElem.getBoundingClientRect();

        setIsActive(
          rect.top <= window.innerHeight + 100 &&
          rect.bottom >= -100
        );
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const materials = useMemo(() => {
    return textures.map(
      (texture) =>
        new THREE.MeshPhysicalMaterial({
          map: texture,
          emissive: "#ffffff",
          emissiveMap: texture,
          emissiveIntensity: 0.3,
          metalness: 0.5,
          roughness: 1,
          clearcoat: 0.1,
        })
    );
  }, []);

  return (
    <div className="techstack-section" id="techstack">
      <h2 className="techstack-title">
        My <span>Tech Stack</span>
      </h2>

      {/* Categorized Tech Cards */}

      <div className="tech-categories-grid">
        {categories.map((cat, i) => (
          <div className="tech-category-card" key={i}>
            <div className="tech-category-header">
              {cat.icon}
              <h3>{cat.title}</h3>
            </div>

            <div className="tech-skills-list">
              {cat.skills.map((skill, sIdx) => (
                <div className="tech-pill" key={sIdx}>
                  {skill.icon}
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Interactive 3D Physics Canvas */}

      <div className="tech-canvas-container">
        <Canvas
          shadows
          gl={{
            alpha: true,
            stencil: false,
            depth: false,
            antialias: false,
          }}
          camera={{
            position: [0, 0, 20],
            fov: 32.5,
            near: 1,
            far: 100,
          }}
          onCreated={(state) => {
            state.gl.toneMappingExposure = 1.5;
          }}
          className="tech-canvas"
        >
          <ambientLight intensity={1} />

          <spotLight
            position={[20, 20, 25]}
            penumbra={1}
            angle={0.2}
            color="white"
            castShadow
            shadow-mapSize={[512, 512]}
          />

          <directionalLight
            position={[0, 5, -4]}
            intensity={2}
          />

          <Physics gravity={[0, 0, 0]}>
            <Pointer isActive={isActive} />

            {spheres.map((props, i) => (
              <SphereGeo
                key={i}
                {...props}
                material={
                  materials[i % materials.length]
                }
                isActive={isActive}
              />
            ))}
          </Physics>

          <Environment
            files="/models/char_enviorment.hdr"
            environmentIntensity={0.5}
            environmentRotation={[0, 4, 2]}
          />

          <EffectComposer enableNormalPass={false}>
            <N8AO
              color="#0f002c"
              aoRadius={2}
              intensity={1.15}
            />
          </EffectComposer>
        </Canvas>
      </div>
    </div>
  );
};

export default TechStack;
