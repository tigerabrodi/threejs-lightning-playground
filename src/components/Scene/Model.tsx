import { useEffect, useMemo } from 'react'
import { useGLTF } from '@react-three/drei'
import { Box3, Vector3, Mesh, Object3D } from 'three'

type ModelProps = {
  url: string | null
}

function DefaultBox() {
  return (
    <mesh position={[0, 0.5, 0]} castShadow>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#888888" />
    </mesh>
  )
}

function LoadedModel({ url }: { url: string }) {
  const { scene } = useGLTF(url)

  // Clone the scene to avoid mutating the cached original
  const clonedScene = useMemo(() => scene.clone(true), [scene])

  // Calculate bounding box and normalize scale
  const { scale, position } = useMemo(() => {
    const box = new Box3().setFromObject(clonedScene)
    const size = new Vector3()
    const center = new Vector3()

    box.getSize(size)
    box.getCenter(center)

    // Find the maximum dimension
    const maxDimension = Math.max(size.x, size.y, size.z)

    // Scale to fit within ~2 units max dimension
    const targetSize = 2
    const normalizedScale = maxDimension > 0 ? targetSize / maxDimension : 1

    // Calculate position to center the model and place on ground
    const yOffset = -box.min.y * normalizedScale

    return {
      scale: normalizedScale,
      position: new Vector3(-center.x * normalizedScale, yOffset, -center.z * normalizedScale)
    }
  }, [clonedScene])

  // Enable castShadow on all meshes
  useEffect(() => {
    clonedScene.traverse((child: Object3D) => {
      if ((child as Mesh).isMesh) {
        child.castShadow = true
        child.receiveShadow = true
      }
    })
  }, [clonedScene])

  return (
    <primitive
      object={clonedScene}
      scale={scale}
      position={position}
    />
  )
}

export function Model({ url }: ModelProps) {
  if (url === null) {
    return <DefaultBox />
  }

  return <LoadedModel url={url} />
}
