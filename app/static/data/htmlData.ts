export const html = [
  // Descriptive Questions (13)
  {
    category: "HTML",
    question: "What is the purpose of the DOCTYPE declaration?",
    answer:
      "The DOCTYPE declaration specifies the HTML version and ensures the browser renders the page in standards mode. It prevents quirks mode, which can cause inconsistent styling across browsers.",
  },
  {
    category: "HTML",
    question: "Explain semantic HTML and why it matters.",
    answer:
      "Semantic HTML uses tags like `<header>`, `<article>`, and `<footer>` to define content meaning rather than just presentation. Benefits include better accessibility (screen readers), SEO (search engines understand structure), and maintainability.",
  },
  {
    category: "HTML",
    question: "What’s the difference between `<div>` and `<span>`?",
    answer:
      "`<div>` is a block-level element used for grouping large content sections, while `<span>` is an inline element for styling small text portions. `<div>` creates line breaks, `<span>` does not.",
  },
  {
    category: "HTML",
    question: "How does the browser process an HTML page?",
    answer:
      "1. Parses HTML to construct the DOM tree. 2. Processes CSS to build the CSSOM. 3. Combines DOM and CSSOM to create the render tree. 4. Layout (calculates element positions). 5. Paint (renders pixels to screen).",
  },
  {
    category: "HTML",
    question: "What are `data-*` attributes? Give an example use case.",
    answer:
      "`data-*` attributes store custom data private to the page. Example: Tracking DOM elements for JavaScript interactions (e.g., `data-user-id='123'`). Accessed via `element.dataset.userId`.",
  },
  {
    category: "HTML",
    question: "Explain the importance of `alt` text in images.",
    answer:
      "`alt` text provides a description for images if they fail to load or for screen readers. Critical for accessibility (WCAG compliance) and SEO (helps search engines understand image content).",
  },
  {
    category: "HTML",
    question: "What is the role of `meta` tags? Name 3 common ones.",
    answer:
      "`meta` tags provide metadata about the page. Examples: 1. `charset='UTF-8'` (character encoding), 2. `viewport` (responsive design), 3. `description` (SEO snippet).",
  },
  {
    category: "HTML",
    question: "How do cookies differ from localStorage and sessionStorage?",
    answer:
      "**Cookies**: Sent with HTTP requests, limited to 4KB, server/client accessible. **localStorage**: Persistent (5MB+, client-only). **sessionStorage**: Tab-specific, cleared on tab close (5MB+).",
  },
  {
    category: "HTML",
    question: "What is the purpose of ARIA attributes? Give 2 examples.",
    answer:
      "ARIA (Accessible Rich Internet Applications) enhances accessibility for assistive technologies. Examples: `aria-label='Close'` (unlabeled buttons), `aria-live='polite'` (dynamic content updates).",
  },
  {
    category: "HTML",
    question:
      "Describe the difference between `async` and `defer` in script loading.",
    answer:
      "**async**: Downloads script asynchronously and executes immediately after, pausing HTML parsing. **defer**: Downloads async but executes after HTML parsing, in order. Use `defer` for DOM-dependent scripts.",
  },
  {
    category: "HTML",
    question: "What are HTML Web Components?",
    answer:
      "Web Components are reusable custom elements (using `CustomElementRegistry`), encapsulated via Shadow DOM. They include: 1. Custom Elements, 2. Shadow DOM, 3. HTML Templates.",
  },
  {
    category: "HTML",
    question: "How does lazy loading improve performance?",
    answer:
      "Lazy loading delays loading non-critical resources (images, iframes) until needed. Reduces initial page load time and bandwidth usage. Implement with `loading='lazy'` or Intersection Observer API.",
  },
  {
    category: "HTML",
    question: "What is the `picture` element used for?",
    answer:
      "The `<picture>` element serves responsive images by providing multiple sources (`<source>`) for different conditions (e.g., viewport width, pixel density). Falls back to `<img>` if no matches.",
  },

  // Coding Questions (7)
  {
    category: "HTML",
    question: "Create a responsive navigation bar with dropdown menus.",
    answer:
      "Use semantic `<nav>`, flexbox for layout, and CSS media queries for mobile responsiveness.",
    code: `
<nav>
  <ul class="navbar">
    <li><a href="/">Home</a></li>
    <li class="dropdown">
      <a href="#">Services</a>
      <ul class="dropdown-menu">
        <li><a href="/web-dev">Web Development</a></li>
        <li><a href="/seo">SEO</a></li>
      </ul>
    </li>
  </ul>
</nav>

<style>
  .navbar { display: flex; gap: 1rem; }
  .dropdown-menu { display: none; }
  .dropdown:hover .dropdown-menu { display: block; }
  @media (max-width: 768px) {
    .navbar { flex-direction: column; }
  }
</style>
    `,
  },
  {
    category: "HTML",
    question: "Embed a YouTube video with autoplay and mute.",
    answer:
      "Use `<iframe>` with YouTube’s embed URL and parameters. Autoplay requires `mute=1` for Chrome’s autoplay policies.",
    code: `
<iframe 
  width="560" 
  height="315" 
  src="https://www.youtube.com/embed/VIDEO_ID?autoplay=1&mute=1" 
  frameborder="0" 
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope" 
  allowfullscreen>
</iframe>
    `,
  },
  {
    category: "HTML",
    question: "Build a form with validation for email and password.",
    answer:
      "Use HTML5 validation attributes: `required`, `type='email'`, and `pattern` for password rules.",
    code: `
<form>
  <label>Email: <input type="email" required></label>
  <label>Password: 
    <input 
      type="password" 
      required 
      pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}" 
      title="8+ chars, 1 uppercase, 1 lowercase, 1 number">
  </label>
  <button type="submit">Submit</button>
</form>
    `,
  },
  {
    category: "HTML",
    question:
      "Create a responsive image with `srcset` for different resolutions.",
    answer:
      "Use `srcset` to provide multiple image sources and let the browser choose the best fit.",
    code: `
<img
  src="default.jpg"
  srcset="small.jpg 480w, medium.jpg 1024w, large.jpg 1600w"
  sizes="(max-width: 600px) 480px, (max-width: 1200px) 1024px, 1600px"
  alt="Responsive image"
>
    `,
  },
  {
    category: "HTML",
    question: "Implement a dark/light theme toggle using HTML/CSS only.",
    answer:
      "Use a checkbox and CSS `:checked` pseudo-class with CSS variables for theming.",
    code: `
<input type="checkbox" id="theme-toggle">
<label for="theme-toggle">Toggle Theme</label>

<style>
  :root { --bg: white; --text: black; }
  #theme-toggle:checked ~ * { --bg: black; --text: white; }
  body { background: var(--bg); color: var(--text); }
</style>
    `,
  },
  {
    category: "HTML",
    question: "Add a favicon to a webpage.",
    answer:
      "Use the `<link>` tag in the `<head>` section with the favicon image (ICO, PNG, or SVG).",
    code: `
<head>
  <link rel="icon" type="image/x-icon" href="/favicon.ico">
  <!-- For modern browsers: -->
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
</head>
    `,
  },
  {
    category: "HTML",
    question:
      "Use the `<details>` and `<summary>` tags to create a collapsible section.",
    answer: "These tags create a native accordion without JavaScript.",
    code: `
<details>
  <summary>Click to expand</summary>
  <p>Hidden content revealed when clicked.</p>
</details>
    `,
  },
];