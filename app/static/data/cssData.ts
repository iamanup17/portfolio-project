export const css = [
  // Fundamental Concepts
  {
    category: "CSS",
    question: "What is the CSS box model?",
    answer:
      "The CSS box model describes the rectangular boxes generated for elements, consisting of: content, padding, border, and margin. It's controlled via `box-sizing` (default: `content-box`).",
    code: `
div {
  width: 300px;         /* Content width */
  padding: 20px;        /* Space inside the border */
  border: 5px solid black; /* Border around padding */
  margin: 10px;         /* Space outside the border */
  box-sizing: border-box; /* Includes padding/border in width */
}
    `,
  },
  {
    category: "CSS",
    question: "Difference between `display: none` and `visibility: hidden`?",
    answer:
      "**`display: none`**: Removes element from DOM flow (no space occupied). **`visibility: hidden`**: Hides element but retains its space in layout.",
  },
  {
    category: "CSS",
    question: "Explain CSS specificity and how it's calculated.",
    answer:
      "Specificity determines which CSS rule is applied when conflicts exist. Calculated as: inline styles (1000) > IDs (100) > classes/attributes (10) > elements (1). `!important` overrides all.",
  },

  // Layout & Positioning
  {
    category: "CSS",
    question: "What is Flexbox? Name 3 key Flexbox properties.",
    answer:
      "Flexbox is a 1D layout model for arranging items in rows/columns. Key properties: `display: flex`, `justify-content`, `align-items`, `flex-direction`, `flex-grow`.",
    code: `
.container {
  display: flex;
  justify-content: center; /* Horizontal alignment */
  align-items: center;     /* Vertical alignment */
  gap: 10px;              /* Space between items */
}
    `,
  },
  {
    category: "CSS",
    question: "What is CSS Grid? How does it differ from Flexbox?",
    answer:
      "Grid is a 2D layout system (rows + columns), while Flexbox is 1D. Grid uses `display: grid`, `grid-template-columns`, and `grid-gap`. Flexbox is better for component-level layouts; Grid for page-level.",
    code: `
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
    `,
  },
  {
    category: "CSS",
    question:
      "Explain `position` property values: static, relative, absolute, fixed, sticky.",
    answer:
      "**static**: Default (no positioning). **relative**: Offsets relative to itself. **absolute**: Relative to nearest positioned ancestor. **fixed**: Relative to viewport. **sticky**: Hybrid of relative + fixed.",
  },

  // Responsive Design
  {
    category: "CSS",
    question: "How do media queries work? Write one for tablets.",
    answer:
      "Media queries apply CSS rules based on device characteristics (e.g., width).",
    code: `
/* Tablet styles (768px to 1024px) */
@media (min-width: 768px) and (max-width: 1024px) {
  body { font-size: 14px; }
}
    `,
  },
  {
    category: "CSS",
    question: "What are CSS variables (custom properties)?",
    answer:
      "Variables defined in `:root` for reusable values (e.g., colors, spacing). Accessed with `var(--name)`.",
    code: `
:root {
  --primary-color: #3498db;
}
.button {
  background-color: var(--primary-color);
}
    `,
  },

  // Advanced Topics
  {
    category: "CSS",
    question: "What is BEM (Block Element Modifier) naming convention?",
    answer:
      "BEM is a CSS methodology for scalable code. **Block**: Standalone component (`menu`). **Element**: Part of block (`menu__item`). **Modifier**: Variation (`menu__item--active`).",
  },
  {
    category: "CSS",
    question: "How does `z-index` work? What creates a stacking context?",
    answer:
      "`z-index` controls element stacking order (higher values appear on top). Stacking contexts are created by properties like `position`, `opacity` < 1, or `transform`.",
  },

  // Coding Questions
  {
    category: "CSS",
    question: "Center a div horizontally and vertically.",
    answer: "Use Flexbox or Grid for modern centering.",
    code: `
/* Method 1: Flexbox */
.parent {
  display: flex;
  justify-content: center;
  align-items: center;
}

/* Method 2: Grid */
.parent {
  display: grid;
  place-items: center;
}

/* Method 3: Absolute positioning (legacy) */
.child {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
    `,
  },
  {
    category: "CSS",
    question:
      "Create a responsive navbar that collapses into a hamburger menu on mobile.",
    answer: "Use Flexbox for layout and media queries to toggle visibility.",
    code: `
.navbar {
  display: flex;
  justify-content: space-between;
}
.nav-links {
  display: flex;
  gap: 20px;
}
.hamburger { display: none; }

@media (max-width: 768px) {
  .nav-links {
    display: none;
    flex-direction: column;
  }
  .hamburger { display: block; }
  /* JavaScript toggles .active class */
  .nav-links.active { display: flex; }
}
    `,
  },
  {
    category: "CSS",
    question: "Style a button with hover, active, and focus states.",
    answer: "Use pseudo-classes for interactive states.",
    code: `
.button {
  padding: 10px 20px;
  background: #3498db;
  transition: background 0.3s;
}
.button:hover { background: #2980b9; }
.button:active { transform: scale(0.98); }
.button:focus { outline: 2px solid #2c3e50; }
    `,
  },
  {
    category: "CSS",
    question: "Create a CSS-only toggle switch.",
    answer: "Use a checkbox hack with `:checked` pseudo-class.",
    code: `
.toggle {
  position: relative;
  width: 60px;
  height: 34px;
}
.toggle-input { display: none; }
.toggle-slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: #ccc;
  transition: .4s;
  border-radius: 34px;
}
.toggle-slider:before {
  content: "";
  position: absolute;
  height: 26px;
  width: 26px;
  left: 4px;
  bottom: 4px;
  background: white;
  transition: .4s;
  border-radius: 50%;
}
.toggle-input:checked + .toggle-slider {
  background: #2196F3;
}
.toggle-input:checked + .toggle-slider:before {
  transform: translateX(26px);
}
    `,
  },
];