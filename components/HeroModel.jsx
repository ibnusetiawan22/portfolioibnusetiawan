import { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Bounds,
  Center,
  Environment,
  Float,
  Html,
  OrbitControls,
  useGLTF,
  useProgress,
} from "@react-three/drei";
import { SkeletonUtils } from "three-stdlib";

function Model({ modelPath }) {
  const { scene } = useGLTF(modelPath);
  const clonedScene = useMemo(() => SkeletonUtils.clone(scene), [scene]);

  return <primitive object={clonedScene} scale={2.15} />;
}

function LoaderState() {
  const { progress, errors } = useProgress();
  const hasError = errors.length > 0;

  return (
    <Html center>
      <div className="rounded-md bg-surface-container px-3 py-2 text-sm text-on-surface-variant">
        {hasError ? "Failed to load 3D model" : `Loading 3D model... ${Math.round(progress)}%`}
      </div>
    </Html>
  );
}

export default function HeroModel({ modelPath }) {
  return (
    <div className="h-[520px] w-full drop-shadow-[0_35px_35px_rgba(129,236,255,0.15)]">
      <Canvas camera={{ fov: 34, position: [0, 2.1, 6.4] }} dpr={[1, 1.8]}>
        <ambientLight intensity={0.95} />
        <directionalLight intensity={1.4} position={[5, 8, 4]} />
        <directionalLight intensity={0.45} position={[-4, 3, -3]} />

        <Suspense fallback={<LoaderState />}>
          <Bounds fit clip observe margin={1.22}>
            <Float floatIntensity={0.58} rotationIntensity={0.22} speed={1.15}>
              <Center>
                <Model modelPath={modelPath} />
              </Center>
            </Float>
          </Bounds>
          <Environment preset="city" />
        </Suspense>

        <OrbitControls
          autoRotate
          autoRotateSpeed={0.7}
          enablePan={false}
          enableZoom={false}
          maxPolarAngle={Math.PI / 1.85}
          minPolarAngle={Math.PI / 3.05}
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload("/models/hero-scene.glb");
