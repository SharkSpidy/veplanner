import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, Environment, ContactShadows } from '@react-three/drei';
import { useStore } from './store/useStore';
import { AssetInstance } from './components/AssetInstance';

export default function App() {
  const { assets, width, length, selectAsset, addAsset } = useStore();

  const handleAddObject = (name: string, path: string) => {
    addAsset({
      name,
      type: 'furniture',
      modelPath: path,
      position: [0, 0, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
    });
  };

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* TOOLBAR */}
      <div style={{ height: '60px', background: '#222', color: '#fff', display: 'flex', alignItems: 'center', padding: '0 20px', gap: '15px' }}>
        <h2 style={{ fontSize: '1.2rem', margin: 0 }}>Venue Builder Pro</h2>
        <button onClick={() => handleAddObject('Couch', '/models/couch.glb')}>+ Add Couch</button>
        <button onClick={() => handleAddObject('LED Wall', '/models/led.glb')}>+ Add LED</button>
        <button onClick={() => selectAsset(null)}>Deselect All</button>
      </div>

      <div style={{ flex: 1, display: 'flex' }}>
        {/* SIDEBAR */}
        <div style={{ width: '200px', background: '#333', padding: '15px', color: '#ccc' }}>
          <h4>Scene Assets</h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {assets.map(a => (
              <li key={a.id} onClick={() => selectAsset(a.id)} style={{ cursor: 'pointer', padding: '5px 0' }}>
                {a.name} {a.id === useStore.getState().selectedId ? '⭐' : ''}
              </li>
            ))}
          </ul>
        </div>

        {/* 3D VIEWPORT */}
        <div style={{ flex: 1, position: 'relative' }}>
          <Canvas shadows camera={{ position: [10, 10, 10], fov: 45 }}>
            <Suspense fallback={null}>
              <Environment preset="apartment" />
              <ambientLight intensity={0.5} />
              
              {/* Ground Plane */}
              <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
                <planeGeometry args={[width, length]} />
                <meshStandardMaterial color="#1a1a1a" />
              </mesh>

              <Grid infiniteGrid fadeDistance={30} sectionSize={1} sectionColor="#444" cellColor="#222" />

              {/* Render all assets in the store */}
              {assets.map((asset) => (
                <AssetInstance key={asset.id} asset={asset} />
              ))}

              <OrbitControls makeDefault />
              <ContactShadows opacity={0.5} scale={20} blur={2.5} far={10} />
            </Suspense>
          </Canvas>
        </div>
      </div>
    </div>
  );
}