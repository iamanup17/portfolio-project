export const next = [
  {
    category: "Next.js",
    question: "What is Next.js?",
    answer:
      "Next.js is a React framework that enables server-side rendering, static site generation, and other advanced features for building modern web applications.",
  },
  {
    category: "Next.js",
    question: "What are the main features of Next.js?",
    answer:
      "Key features include:\n- Server-side rendering (SSR)\n- Static site generation (SSG)\n- API routes\n- File-system routing\n- Built-in CSS and Sass support\n- Image optimization\n- Middleware support",
  },
  {
    category: "Next.js",
    question: "What is the difference between SSR and SSG in Next.js?",
    answer:
      "SSR (Server-Side Rendering) generates pages on each request\nSSG (Static Site Generation) generates pages at build time\nSSR is good for frequently updated data, SSG is better for performance and caching",
  },
  {
    category: "Next.js",
    question: "How does routing work in Next.js?",
    answer:
      "Next.js uses file-system based routing. Files in the 'pages' directory automatically become routes.\nExample:\npages/about.js → /about\npages/blog/[slug].js → /blog/:slug (dynamic route)",
  },
  {
    category: "Next.js",
    question: "What are API routes in Next.js?",
    answer:
      "API routes let you create server-side endpoints as Node.js functions. Files in pages/api/* become API endpoints.",
    code: `// pages/api/hello.js
export default function handler(req, res) {
  res.status(200).json({ message: 'Hello World' });
}`,
  },
  {
    category: "Next.js",
    question: "How do you fetch data in Next.js?",
    answer:
      "Next.js provides three methods:\n1. getStaticProps (SSG)\n2. getServerSideProps (SSR)\n3. Client-side fetching (using useEffect or SWR)",
  },
  {
    category: "Next.js",
    question: "What is getStaticProps?",
    answer:
      "A function that runs at build time to fetch data for static generation. The page is pre-rendered with this data.",
    code: `export async function getStaticProps() {
  const res = await fetch('https://.../posts');
  const posts = await res.json();
  return { props: { posts } };
}`,
  },
  {
    category: "Next.js",
    question: "What is getServerSideProps?",
    answer:
      "A function that runs on each request to fetch data for server-side rendering.",
    code: `export async function getServerSideProps(context) {
  const res = await fetch(\`https://.../data?user=\${context.params.user}\`);
  const data = await res.json();
  return { props: { data } };
}`,
  },
  {
    category: "Next.js",
    question: "What is ISR (Incremental Static Regeneration)?",
    answer:
      "Allows you to update static pages after build time by re-generating them in the background at specified intervals.",
    code: `export async function getStaticProps() {
  const res = await fetch('https://.../posts');
  const posts = await res.json();
  return { 
    props: { posts },
    revalidate: 60 // Regenerate every 60 seconds
  };
}`,
  },
  {
    category: "Next.js",
    question: "How do you optimize images in Next.js?",
    answer:
      "Using the built-in Image component from 'next/image' which provides automatic optimization, lazy loading, and responsive images.",
    code: `import Image from 'next/image';

function MyComponent() {
  return (
    <Image 
      src="/profile.jpg" 
      alt="Profile" 
      width={500} 
      height={500}
    />
  );
}`,
  },
  {
    category: "Next.js",
    question: "What is next/link used for?",
    answer:
      "It's a component for client-side transitions between routes that enables SPA-like navigation without full page reloads.",
    code: `import Link from 'next/link';

function MyComponent() {
  return (
    <Link href="/about">
      <a>About Page</a>
    </Link>
  );
}`,
  },
  {
    category: "Next.js",
    question: "How do you handle environment variables in Next.js?",
    answer:
      "Using .env.local file (for local development) with NEXT_PUBLIC_ prefix for client-side accessible variables.",
    code: `// .env.local
NEXT_PUBLIC_API_URL=https://api.example.com
SECRET_KEY=123456 // Only server-side`,
  },
  {
    category: "Next.js",
    question: "What is next/head used for?",
    answer:
      "A component to modify the <head> of the HTML document (for meta tags, title, etc.).",
    code: `import Head from 'next/head';

function MyComponent() {
  return (
    <Head>
      <title>My Page Title</title>
      <meta name="description" content="My page description" />
    </Head>
  );
}`,
  },
  {
    category: "Next.js",
    question: "How do you implement dynamic routes in Next.js?",
    answer:
      "By creating files with square brackets like [id].js in the pages directory, then accessing the parameter via router or getStaticPaths.",
    code: `// pages/post/[id].js
export async function getStaticPaths() {
  return {
    paths: [{ params: { id: '1' } }, { params: { id: '2' } }],
    fallback: false
  };
}`,
  },
  {
    category: "Next.js",
    question: "What is the 'fallback' property in getStaticPaths?",
    answer:
      "It controls how Next.js handles paths not generated at build time:\n- false: 404 for unknown paths\n- true: Generate on demand\n- 'blocking': Wait for generation before showing",
  },
  {
    category: "Next.js",
    question: "How do you add CSS to a Next.js application?",
    answer:
      "Multiple ways:\n- Global CSS in pages/_app.js\n- CSS Modules\n- Sass support\n- CSS-in-JS libraries\n- Tailwind CSS (popular choice)",
  },
  {
    category: "Next.js",
    question: "What is the purpose of _app.js?",
    answer:
      "The top-level React component that initializes all pages. Used for:\n- Persisting layout between page changes\n- Keeping state\n- Injecting global CSS\n- Custom error handling",
  },
  {
    category: "Next.js",
    question: "What is the purpose of _document.js?",
    answer:
      "Customizes the HTML document structure. Used for:\n- Changing the <html> or <body> tags\n- Adding external scripts/fonts\n- Server-side rendering for CSS-in-JS",
  },
  {
    category: "Next.js",
    question: "How do you implement authentication in Next.js?",
    answer:
      "Common approaches:\n- NextAuth.js (popular library)\n- Custom JWT implementation\n- Third-party services (Auth0, Firebase Auth)\n- Cookie-based sessions",
  },
  {
    category: "Next.js",
    question: "What is middleware in Next.js?",
    answer:
      "Code that runs before a request is completed, allowing you to modify the response. Useful for:\n- Authentication\n- Redirects\n- Rewrites\n- Headers modification",
    code: `// middleware.js
export function middleware(request) {
  if (!request.cookies.has('auth')) {
    return Response.redirect(new URL('/login', request.url));
  }
}`,
  },
  {
    category: "Next.js",
    question: "How do you deploy a Next.js application?",
    answer:
      "Popular options:\n- Vercel (recommended)\n- Netlify\n- AWS\n- Docker containers\n- Node.js servers\nStatic exports can be hosted anywhere",
  },
  {
    category: "Next.js",
    question: "What is next.config.js used for?",
    answer:
      "Configuration file for customizing Next.js behavior:\n- Environment variables\n- Webpack config\n- Redirects/rewrites\n- Headers\n- Image domains",
    code: `// next.config.js
module.exports = {
  images: {
    domains: ['example.com'],
  },
  reactStrictMode: true,
};`,
  },
  {
    category: "Next.js",
    question: "How do you handle internationalization (i18n) in Next.js?",
    answer:
      "Built-in i18n support or libraries like next-i18next.\nNative solution includes:\n- Sub-path routing (/en/about)\n- Domain routing (example.com/en)\n- Automatic locale detection",
  },
  {
    category: "Next.js",
    question: "What is the difference between Pages Router and App Router?",
    answer:
      "Pages Router is the original file-based router.\nApp Router (introduced in v13) is the new directory-based router with:\n- Improved layouts\n- Server Components\n- Streaming\n- Simplified data fetching",
  },
  {
    category: "Next.js",
    question: "How do you create a custom 404 page in Next.js?",
    answer:
      "By creating a 404.js file in the pages directory that exports a React component.",
    code: `// pages/404.js
export default function Custom404() {
  return <h1>404 - Page Not Found</h1>;
}`,
  },
  {
    category: "Next.js",
    question: "What are React Server Components in Next.js?",
    answer:
      "Components that render on the server by default, reducing client-side JavaScript. Features:\n- Zero bundle size\n- Direct access to server-side resources\n- Automatic code splitting\n- Can be mixed with Client Components",
  },
];
