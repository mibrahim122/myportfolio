import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

import Computer from "./Computer";

// Scene palette per theme so the 3D desk blends with the Slate + Blue design.
const PALETTE = {
  light: { floor: "#cbd5e1", ambient: 0.9, key: "#ffffff" },
  dark: { floor: "#1e293b", ambient: 0.55, key: "#e0e7ff" },
};

const ContactExperience = ({ theme = "light" }) => {
  const colors = PALETTE[theme] ?? PALETTE.light;

  return (
    <Canvas shadows camera={{ position: [0, 3, 7], fov: 45 }}>
      <ambientLight intensity={colors.ambient} color="#ffffff" />

      <directionalLight position={[5, 5, 3]} intensity={2.5} color={colors.key} />

      <directionalLight
        position={[5, 9, 1]}
        castShadow
        intensity={2.5}
        color={colors.key}
      />

      <OrbitControls
        enableZoom={false}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2}
      />

      <group scale={[1, 1, 1]}>
        <mesh
          receiveShadow
          position={[0, -1.5, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[30, 30]} />
          <meshStandardMaterial color={colors.floor} />
        </mesh>
      </group>

      <group scale={0.03} position={[0, -1.49, -2]} castShadow>
        <Computer />
      </group>
    </Canvas>
  );
};

export default ContactExperience;
