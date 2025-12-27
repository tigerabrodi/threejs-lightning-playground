# Three.js Lighting Playground

Upload GLB models and experiment with different Three.js light types in real-time.

## Features

- Drag & drop GLB model upload
- 6 light types with full parameter control:
  - Ambient Light
  - Hemisphere Light
  - Directional Light (with shadows)
  - Point Light
  - Spot Light (with shadows)
  - Rect Area Light
- Real-time parameter adjustment
- Auto-center and scale models
- Shadow support

## Tech Stack

- Bun
- Vite
- React + TypeScript
- Three.js + @react-three/fiber + @react-three/drei
- Tailwind CSS

## Getting Started

```bash
bun install
bun dev
```

## Usage

1. Open the app in your browser
2. Drag & drop a `.glb` file onto the upload area (or click to browse)
3. Toggle lights on/off and adjust their parameters in the sidebar
4. Use mouse to orbit, zoom, and pan the camera
