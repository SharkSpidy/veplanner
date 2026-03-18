import React from 'react';
import { useGLTF, TransformControls } from '@react-three/drei';
import { useStore } from '../store/useStore';
import { VenueAsset } from '../types/scene';

interface Props {
  asset: VenueAsset;
}

export const AssetInstance: React.FC<Props> = ({ asset }) => {
  const { scene } = useGLTF(asset.modelPath);
  const selectedId = useStore((state) => state.selectedId);
  const selectAsset = useStore((state) => state.selectAsset);
  const updateAsset = useStore((state) => state.updateAsset);

  const isSelected = selectedId === asset.id;

  return (
    <>
      {isSelected && (
        <TransformControls
          mode="translate" // You can toggle between 'translate', 'rotate', 'scale'
          position={asset.position}
          onMouseUp={(e) => {
            // Update the store when the user finishes dragging
            const { position, rotation, scale } = e?.target.object;
            updateAsset(asset.id, {
              position: [position.x, position.y, position.z],
              rotation: [rotation.x, rotation.y, rotation.z],
              scale: [scale.x, scale.y, scale.z],
            });
          }}
        />
      )}
      
      <primitive
        object={scene.clone()} // Clone allows multiple instances of the same model
        position={asset.position}
        rotation={asset.rotation}
        scale={asset.scale}
        onClick={(e: any) => {
          e.stopPropagation();
          selectAsset(asset.id);
        }}
      />
    </>
  );
};