import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.cjs";
import { useState, useRef, Suspense } from "react";
import { Group } from "three";

function Stars(props: any) {
  const ref = useRef<Group>(null);
  const [sphere] = useState(() => random.inSphere(new Float32Array(5000), { radius: 1.5 }));

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#b026ff"
          size={0.002}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

function NeonGrid() {
  const ref = useRef<Group>(null);
  
  useFrame((state) => {
    if (ref.current) {
       ref.current.position.y = -0.5 + Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
    }
  });

  return (
    <group ref={ref} rotation={[Math.PI / 2.5, 0, 0]} position={[0, -0.5, 0]}>
       <gridHelper args={[20, 40, 0xff00cc, 0x4d4dff]} />
    </group>
  );
}

export function Background3D() {
  return (
    <div className="fixed inset-0 -z-10 bg-[#0b0b0f]">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Suspense fallback={null}>
          <Stars />
          <NeonGrid />
          <ambientLight intensity={0.5} />
        </Suspense>
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0f] via-transparent to-transparent pointer-events-none" />
    </div>
  );
}
