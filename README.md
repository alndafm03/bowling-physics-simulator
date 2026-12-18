# Bowling Physics Simulator

An interactive 3D bowling simulation built with JavaScript and Three.js. The project implements a custom rigid-body physics engine rather than using a third-party physics library.

## Features
- Skid, hook and roll phases with position-dependent lane friction.
- Translational and rotational motion using fixed-step semi-implicit Euler integration.
- Impulse-based ball/pin and pin/pin collisions.
- Visual simulation controls, camera and HUD.

## Technology stack
JavaScript (ES modules), Three.js and Vite.

## Getting started
Install Node.js and npm.

```bash
git clone https://github.com/alndafm03/bowling-physics-simulator.git
cd bowling-physics-simulator
npm ci
npm run dev
```

Open the URL printed by Vite. To create and preview a production build:

```bash
npm run build
npm run preview
```

## Architecture

| Directory | Responsibility |
| --- | --- |
| `src/physics/` | Rigid bodies, integration and analytical model |
| `src/collision/` | Collision detection and contact resolution |
| `src/entities/` | Ball, lane and pins |
| `src/rendering/` | Three.js rendering and camera |
| `src/ui/` | Controls and HUD |

Read [PHYSICS.md](PHYSICS.md) for equations, implementation mapping and documented analytical comparisons. The simulation is a numerical model, not a certified real-world prediction tool.

## Status
Simulation project; build and numerical results have not been independently rerun during this documentation update.
