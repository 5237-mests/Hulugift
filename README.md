# Hulugram Frontend Trial Task: Gift Unboxing Animation

## Project info

## How can I edit or run this code?

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone the repository.

The only requirement is having Node.js & npm installed.

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone https://github.com/5237-mests/Hulugift.git

# Step 2: Navigate to the project directory.
cd Hulugift

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

The application should automatically open in your browser at http://localhost:8080.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS
- Framer-motion

🏗️ Implementation Notes

Architecture

The entire application is separated into different components, each responsible for a specific task.

Main: The main entry point of the application, responsible for rendering the main component.
App: The main component, for routing and rendering the main view.

Index: Orchestrates the main component states (open/closed, flying gift).

GiftBox: The main container for the 3D box, responsible for the base's tilt animation and handling accessibility interactions.

AccessibleBox: The main interactive element, responsible for the lid's rotation animation and accessibility interactions.

Lid: The top piece, responsible for the rotation animation (opening to the left side via rotateY).

GiftAnimation: Handles the reveal, scaling up, and upward "flight" of the hidden gift/emoji.

Confetti: Handles the explosive particle effect upon opening.

Key Technologies

React (Functional Components & Hooks)

Framer Motion: Used for declarative, physics-based 3D animations, greatly simplifying the spring-based transitions for the lid and box base.

Tailwind CSS: Used for rapid, utility-first styling.

Animation & Visual Decisions

3D Effect: Achieved using standard CSS 3D transforms (transform-style: preserve-3d and translateZ) within the AccessibleBox wrapper.

Lid Movement: The lid opens to the left side using transformOrigin: "0% 50%" and rotateY(-110) degrees.

Box Tilt: The entire box base tips back slightly using rotateX(-110deg) to give a dynamic viewing angle upon reveal.

The Reveal: The gift starts hidden (scale: 0.5, y: 0) and is rapidly launched upward (y: -250) when the lid is removed, providing a pop-out surprise effect.

♿ Accessibility & Performance

Accessibility Requirements

Keyboard Interaction

The AccessibleBox component is rendered with role="button", tabIndex={0}, and handles onClick (mouse) and onKeyDown (Enter/Space) events.

ARIA Roles/Labels

Uses aria-label="Open gift box", aria-pressed={isOpen}, and aria-expanded={isOpen} on the main interactive element.

Reduced Motion

Implemented a custom useReducedMotion hook that respects the user's OS preference ((prefers-reduced-motion: reduce) media query). If true, the Framer Motion transition duration is reduced to a quick 0.3s to minimize visual stress.

Performance Considerations

CSS vs. JS Animation: All animation is handled efficiently by Framer Motion, which primarily uses CSS transforms (translate, rotate, scale) that are GPU-accelerated for high performance.

Confetti: The confetti effect is generated using a small number of simple <div> elements and native CSS transitions, preventing major performance bottlenecks.

Audio: Using the Web Audio API avoids network calls for loading sound files, ensuring the celebratory chime is immediate and high-performance.

⏱️ Time Estimation & Improvements

Approximate Time Spent:

~13 Hours

Future Improvements (Given More Time)

Testing: Implement unit tests (e.g., using Jest/Testing Library) for component rendering, state transitions, and specifically the useReducedMotion hook.

Lid Detachment: Instead of rotating the lid, the animation could be changed to have the lid detach completely from the box and float/fall off-screen.

Content Slot: Refactor the GiftAnimation into a reusable slot to easily inject diverse, complex content (e.g., custom images, forms, or video) into the revealed area.

GiftAnimation: Instead of scaling the gift/emoji, the animation could be changed to have the gift/emoji float/fall off-screen, then reappear at the top of the box.

Optimized Mobile View: Currently, the box size is fixed in rem; it could be made fully responsive using viewport units (vw) for optimal mobile scaling.
