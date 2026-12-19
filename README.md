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

## From sliding to rolling

```mermaid
flowchart LR
    Launch[Launch speed] --> Skid[Sliding friction]
    Skid --> Spin[Spin increases]
    Spin --> Match[Rim speed equals forward speed]
    Match --> Roll[Pure rolling]
```

For a solid sphere released without spin at **5 m/s**, with constant friction **0.08** and gravity **9.8 m/s²**, the [analytical model](src/physics/BowlingPhysicsModel.js) predicts rolling after about **1.82 s** and **7.81 m**. The interactive lane uses [position-dependent friction](src/config.js), so its trajectory can differ.

Run the [four physics checks](tests/physics.test.js) with Node.js 20+ from the repository root. No browser or npm install is needed for these checks.

```bash
node --test tests/physics.test.js
```

The checks cover the worked example, rim speed at rolling onset, friction scaling and lane-zone boundaries. For a visual comparison, hold launch speed fixed and vary spin between throws. Watch the lateral path before impact.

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
The analytical checks do not validate rendering, pin collisions or the production build.
