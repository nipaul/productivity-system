# Productivity System

A single-page React experience that guides a five-layer productivity workflow: Capture, Triage, Plan, Focus, and Review. Built as one self-contained component with inline styles so it is easy to drop into any React app.

## Features
- Guided flow across the five layers with a tabbed UI
- Interactive capture list, Eisenhower triage, time-block planning, and focus timer
- Opinionated prompts, checklists, and weekly review templates
- All styling co-located in the component for easy customization

## Project Structure
- `src/productivity-system.jsx` — main React component (default export `App`)

## Usage
This repo ships a single React component. Render it from your app entry point.

```jsx
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./productivity-system";

createRoot(document.getElementById("root")).render(<App />);
```

## Customization
Edit the data arrays near the top of the file to tailor the content:
- `LAYERS`, `EISENHOWER`, `CAPTURE_TRIGGERS`, `FOCUS_PROTOCOLS`, `REVIEW_ITEMS`, `OUTCOME_TEMPLATE`

## License
MIT. See `LICENSE.md`.
