# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.



## Frontend AI — Button Lifecycle Animation

### Overview
An interactive button lifecycle demonstration built with React and CSS animations. The buttons communicate meaningful feedback throughout the interaction lifecycle.

### Features
- Idle, hover, focus, active, loading, success, and error states.
- Success and error simulations.
- Random simulation with an 80% success and 20% failure chance.
- Loading spinner and success checkmark.
- Error shake animation with retry feedback.
- Prevents repeated clicks while a request is processing.
- Keyboard-accessible controls with visible focus indicators.
- Respects `prefers-reduced-motion`.

### Motion Design
- Hover and active transitions: 180–220ms.
- Success animation: approximately 350–400ms.
- Error shake: 380ms.
- Loading spinner: 700ms per rotation.
- CSS transform and opacity are used for motion effects.
- Reduced-motion preferences disable animations and transitions.

### Run Locally
```bash
npm install
npm run dev