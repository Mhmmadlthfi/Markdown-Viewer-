# Migration Specification — Vanilla JS to React

## 1. Overview

Migrate the existing Markdown Documentation Renderer from a Vanilla HTML/CSS/JavaScript architecture to React.js while preserving the existing visual design, functionality, routing behavior, Markdown rendering pipeline, and overall user experience.

The project currently uses Vite and already works correctly.

The purpose of this migration is NOT to redesign the application.

The primary goal is to improve:

- Code maintainability
- Component organization
- Separation of concerns
- Readability
- Reusability
- State management
- Navigation logic
- Future extensibility

The existing functionality should remain intact after migration.

---

# 2. Main Goal

Transform the current architecture:

```text
HTML
CSS
Vanilla JavaScript
  │
  ├── Router logic
  ├── Navigation logic
  ├── Markdown rendering
  ├── Theme logic
  ├── TOC logic
  └── UI manipulation
````

into:

```text
React
  │
  ├── Components
  ├── Hooks
  ├── Router
  ├── Markdown Renderer
  ├── Theme
  ├── Navigation
  └── Documentation data
```

The application must remain a lightweight static frontend.

---

# 3. Important Constraint

Do NOT rewrite the application from scratch.

First inspect the existing implementation and identify:

* Existing features
* Existing UI structure
* Existing CSS
* Existing Markdown rendering pipeline
* Existing router behavior
* Existing navigation behavior
* Existing manifest structure
* Existing theme implementation
* Existing TOC implementation
* Existing syntax highlighting
* Existing security/sanitization logic

Then migrate these features into React components.

Existing behavior has priority over introducing new behavior.

---

# 4. Technology Stack

Use:

* React
* Vite
* JavaScript or JSX
* Existing CSS/Tailwind configuration
* Existing Markdown parser
* Existing syntax highlighting library
* Existing DOM sanitization library
* Existing icon library if already present

Do NOT introduce TypeScript unless explicitly necessary.

Do NOT introduce a backend.

Do NOT introduce a database.

Do NOT introduce server-side rendering.

The application must remain a static frontend.

---

# 5. Vite Production Build

The project must continue using Vite.

Development:

```bash
npm run dev
```

Production:

```bash
npm run build
```

The production result must remain static assets:

```text
dist/
├── index.html
├── assets/
│   ├── *.js
│   └── *.css
└── docs/
  ├── *.md
  └── manifest.json
```

React is a development/application framework and should not change the deployment model.

The browser will ultimately receive generated HTML/CSS/JavaScript assets.

Do NOT attempt to deploy the React source code directly.

---

# 6. Recommended Project Structure

Refactor the project toward a structure similar to:

```text
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   └── PageLayout.jsx
│   │
│   ├── documentation/
│   │   ├── MarkdownRenderer.jsx
│   │   ├── TableOfContents.jsx
│   │   ├── DocumentHeader.jsx
│   │   ├── DocumentNavigation.jsx
│   │   └── DocumentList.jsx
│   │
│   └── ui/
│       ├── ThemeToggle.jsx
│       ├── CopyButton.jsx
│       ├── BackToTop.jsx
│       └── NotFound.jsx
│
├── pages/
│   ├── HomePage.jsx
│   └── DocumentationPage.jsx
│
├── hooks/
│   ├── useTheme.js
│   └── useDocument.js
│
├── services/
│   ├── documentService.js
│   └── manifestService.js
│
├── utils/
│   ├── router.js
│   └── markdown.js
│
├── App.jsx
├── main.jsx
└── styles.css
```

This is a guideline.

Do not create files merely for the sake of creating files.

Keep the architecture simple where possible.

---

# 7. Component Philosophy

Avoid creating a single huge component such as:

```jsx
<App />
```

containing hundreds of lines of JSX and logic.

Instead, separate responsibilities.

Example:

```text
App
│
├── Navbar
│    └── ThemeToggle
│
└── PageLayout
    │
    ├── Sidebar / TOC
    │
    └── DocumentationPage
          │
          ├── DocumentHeader
          ├── MarkdownRenderer
          └── DocumentNavigation
```

Each component should have a clear responsibility.

---

# 8. App Component

`App.jsx` should primarily determine which page should be rendered.

Conceptually:

```jsx
function App() {
  const route = getCurrentRoute();

  if (route.type === 'home') {
      return <HomePage />;
  }

  if (route.type === 'documentation') {
      return <DocumentationPage slug={route.slug} />;
  }

  return <NotFound />;
}
```

Do not put the complete documentation rendering logic inside `App.jsx`.

---

# 9. Routing

The existing custom routing behavior should be preserved.

A full routing framework is NOT required at this stage.

Use a lightweight router abstraction.

Example:

```js
getCurrentRoute()
```

should return something conceptually like:

```js
{
  type: 'documentation',
  slug: 'update-dashboard'
}
```

or:

```js
{
  type: 'home'
}
```

or:

```js
{
  type: 'not-found'
}
```

The router should not contain UI logic.

Avoid:

```js
router.js
  ├── create HTML
  ├── modify DOM
  ├── render buttons
  └── manipulate document elements
```

Instead:

```text
Router
  ↓
Route information
  ↓
React
  ↓
Component rendering
```

This is one of the primary reasons for migrating to React.

---

# 10. Browser History

Navigation should use the History API where appropriate:

```js
history.pushState()
```

and:

```js
window.addEventListener('popstate', ...)
```

React state should react to route changes.

Avoid manually manipulating large portions of the DOM when navigating between documents.

---

# 11. Navigation Component

The existing navigation logic should be migrated into React components.

Instead of generating HTML inside JavaScript such as:

```js
element.innerHTML = `
  <div>
      ...
  </div>
`;
```

use JSX:

```jsx
function DocumentNavigation({ previous, next }) {
  return (
      <nav>
          {previous && (
              <Link ...>
                  ...
              </Link>
          )}

          {next && (
              <Link ...>
                  ...
              </Link>
          )}
      </nav>
  );
}
```

This is an important migration requirement.

Avoid large HTML template strings inside JavaScript.

---

# 12. Documentation Loading

The application must continue loading Markdown files dynamically.

Example:

```text
/update-dashboard
      ↓
manifest.json
      ↓
find slug
      ↓
/docs/update-dashboard.md
      ↓
fetch()
      ↓
MarkdownRenderer
```

Create a dedicated document service.

Example:

```js
getDocumentBySlug(slug)
```

Responsibilities:

* Load manifest
* Find document metadata
* Resolve Markdown file
* Fetch Markdown content

It should NOT manipulate the DOM.

---

# 13. React Documentation Page

The documentation page should roughly follow:

```jsx
function DocumentationPage({ slug }) {
  const { document, content, loading, error } = useDocument(slug);

  if (loading) {
      return <LoadingState />;
  }

  if (error) {
      return <NotFound />;
  }

  return (
      <PageLayout>
          <DocumentHeader document={document} />

          <MarkdownRenderer content={content} />

          <DocumentNavigation document={document} />
      </PageLayout>
  );
}
```

The exact implementation may differ.

The important point is that React controls UI state and rendering.

---

# 14. useDocument Hook

Create a reusable hook:

```js
useDocument(slug)
```

Responsibilities:

* Fetch document metadata
* Fetch Markdown content
* Track loading state
* Track error state
* Handle route/document changes
* Prevent stale state when switching documents

Conceptual API:

```js
const {
  document,
  content,
  loading,
  error
} = useDocument(slug);
```

Do not put document fetching directly inside many unrelated components.

---

# 15. Markdown Renderer

Create:

```text
MarkdownRenderer.jsx
```

Its responsibility is:

```text
Markdown string
    ↓
Markdown parser
    ↓
HTML
    ↓
Sanitization
    ↓
React rendering
```

Preserve the existing Markdown parsing library.

Preserve existing syntax highlighting.

Preserve DOM sanitization.

Do not remove the security layer.

---

# 16. Security

The existing sanitization behavior must remain.

Expected pipeline:

```text
Markdown
  ↓
Markdown Parser
  ↓
HTML
  ↓
DOMPurify
  ↓
React rendering
```

Do NOT directly inject unsanitized Markdown-generated HTML.

Avoid:

```jsx
<div dangerouslySetInnerHTML={{ __html: rawHtml }} />
```

unless `rawHtml` has already passed through the existing sanitization process.

---

# 17. Markdown Features

The migration must preserve support for:

* Headings
* Paragraphs
* Bold
* Italic
* Inline code
* Code blocks
* Syntax highlighting
* Lists
* Ordered lists
* Tables
* Blockquotes
* Links
* Images
* Horizontal rules
* Existing custom Markdown extensions
* Existing callout styles if implemented

---

# 18. External Images

Markdown external image URLs must continue working.

Example:

```markdown
![Dashboard](https://example.com/dashboard.webp)
```

Relative images must also continue working if currently supported.

Do not hard-code image handling into the React component.

The Markdown renderer should handle image output consistently.

---

# 19. Theme System

Preserve existing:

* Light mode
* Dark mode
* Theme persistence
* Theme toggle

Theme state should be managed through React.

Recommended abstraction:

```js
useTheme()
```

Example:

```jsx
const {
  theme,
  toggleTheme
} = useTheme();
```

The theme preference should continue using:

```text
localStorage
```

if that is how the existing implementation works.

Do not introduce a large state-management library just for theme state.

---

# 20. Navbar

The navbar should become a React component:

```text
Navbar
├── Brand
├── Navigation
└── ThemeToggle
```

Do not generate navbar HTML dynamically through JavaScript strings.

Use JSX.

---

# 21. Table of Contents

The existing TOC functionality must be preserved.

Recommended component:

```jsx
<TableOfContents />
```

The TOC may be generated from Markdown heading information.

Responsibilities should be separated:

```text
Markdown
  ↓
Heading information
  ↓
TOC
```

Avoid manipulating the DOM manually to build the TOC if React state/rendering can handle it.

---

# 22. Copy Code Button

Existing copy-code functionality must remain.

The React implementation should use event handlers rather than manually attaching listeners to every button.

Example:

```jsx
<button onClick={handleCopy}>
  Copy
</button>
```

Avoid:

```js
document.querySelectorAll(...)
  .forEach(...)
```

where React event handling can replace it.

---

# 23. Back To Top

Existing Back-to-Top functionality should remain.

Prefer React event lifecycle:

```js
useEffect(() => {
  ...
}, []);
```

and proper cleanup:

```js
return () => {
  ...
};
```

Avoid leaving global event listeners attached indefinitely.

---

# 24. Reading Progress

If the existing application contains reading progress functionality, migrate it into a React-friendly implementation.

Possible component:

```text
ReadingProgress
```

It may listen to:

```text
scroll
```

but must properly clean up the event listener.

---

# 25. Loading State

Add or preserve a clean loading state when Markdown is being fetched.

Example:

```text
Loading documentation...
```

Prefer a subtle skeleton/spinner rather than leaving the page blank.

---

# 26. Error State

Handle:

* Manifest unavailable
* Markdown unavailable
* Invalid slug
* Network error
* Missing document

Display a user-friendly error page.

Do not expose raw JavaScript errors to users.

---

# 27. 404 Page

Preserve the existing custom 404 behavior.

Example:

```text
Documentation Not Found

The documentation you're looking for doesn't exist.

[Back to Documentation]
```

This should be a React component.

---

# 28. Document Metadata

Preserve support for:

```json
{
  "slug": "update-dashboard",
  "file": "/docs/update-dashboard.md",
  "title": "Update Dashboard",
  "description": "Dashboard changes",
  "date": "2026-08-25"
}
```

React should use metadata to update:

```html
<title>
```

and other relevant document metadata.

---

# 29. Previous / Next Navigation

Preserve previous/next navigation.

Example:

```text
┌──────────────────────┐      ┌──────────────────────┐
│ ← Previous           │      │ Next →              │
│ Update Login         │      │ Payment Update      │
└──────────────────────┘      └──────────────────────┘
```

This should be rendered by:

```jsx
<DocumentNavigation />
```

rather than generated using HTML strings.

---

# 30. Homepage

Preserve the documentation index.

Example:

```text
Documentation

Recent Updates

Update Dashboard
25 August 2026

Update Login
20 August 2026

Payment Configuration
15 August 2026
```

Implement as:

```jsx
<DocumentList />
```

using manifest data.

---

# 31. State Management

Do NOT introduce Redux, Zustand, MobX, or another global state management library unless there is a demonstrated need.

The application is small enough that:

* React state
* React context where appropriate
* Custom hooks

should be sufficient.

Examples:

```text
Theme → useTheme
Document → useDocument
Route → useRouter/useRoute
Manifest → document service
```

Keep state local whenever possible.

---

# 32. CSS / Tailwind

Preserve the existing visual design.

If Tailwind is already configured, continue using Tailwind.

Do not rewrite all existing styles unnecessarily.

Existing custom Markdown styling must remain visually consistent.

The migration is primarily an architectural migration, not a UI redesign.

---

# 33. Avoid Overengineering

This is intentionally a small application.

Do NOT introduce:

* Redux
* React Query
* Next.js
* React Router unless actually required
* complex dependency injection
* global event buses
* unnecessary abstraction layers
* backend API
* database

Every dependency must have a clear justification.

---

# 34. CDN Requirement

Existing CDN-based libraries may remain if they are already part of the project.

However, prefer npm packages for React ecosystem dependencies when appropriate.

React itself should be installed through npm:

```bash
npm install react react-dom
```

Vite remains the build system.

Existing third-party libraries should not be migrated unnecessarily if the current implementation already works.

---

# 35. Build Output

After migration:

```bash
npm run build
```

must succeed.

The result should be a static `dist/` directory.

Example:

```text
dist/
├── index.html
├── assets/
│   ├── index-xxxxx.js
│   └── index-xxxxx.css
└── docs/
  ├── manifest.json
  ├── update-login.md
  └── update-dashboard.md
```

No Node.js server should be required to serve production.

---

# 36. Deployment Compatibility

The application must remain compatible with:

* Vercel
* Netlify
* Static web server
* Existing public server

No runtime Node.js server should be required.

The production application must work as a static SPA.

---

# 37. SPA Fallback

Because routes such as:

```text
/update-dashboard
```

are handled client-side, the deployment must preserve SPA fallback behavior.

The following should resolve to the React application:

```text
/update-dashboard
/update-login
/payment-configuration
```

The static host should serve:

```text
index.html
```

for unknown application routes.

Do NOT break the existing deployment configuration.

---

# 38. Migration Strategy

Perform the migration incrementally.

Recommended order:

### Step 1

Install React dependencies.

### Step 2

Create:

```text
main.jsx
App.jsx
```

### Step 3

Move existing global layout into React.

### Step 4

Move navbar/theme into React.

### Step 5

Move routing logic.

### Step 6

Move document loading logic.

### Step 7

Move Markdown renderer.

### Step 8

Move TOC.

### Step 9

Move document navigation.

### Step 10

Move homepage/document list.

### Step 11

Remove obsolete Vanilla JS code.

### Step 12

Run production build and verify deployment.

---

# 39. Important Migration Rule

Do not leave two competing implementations active.

For example, avoid having:

```text
Old Vanilla Router
      +
React Router
```

or:

```text
Old Vanilla Navigation
      +
React Navigation
```

After a feature has been migrated successfully, remove the obsolete implementation.

There should be one source of truth.

---

# 40. Verification Checklist

After migration verify:

## Application

* [ ] Application starts with `npm run dev`
* [ ] Production build succeeds
* [ ] No console errors
* [ ] No unnecessary network errors

## Routing

* [ ] `/` works
* [ ] `/update-login` works
* [ ] `/update-dashboard` works
* [ ] Browser refresh on documentation route works
* [ ] Back button works
* [ ] Forward button works
* [ ] Invalid route shows 404

## Markdown

* [ ] Markdown renders correctly
* [ ] Heading works
* [ ] Code block works
* [ ] Syntax highlighting works
* [ ] Inline code works
* [ ] Tables work
* [ ] Lists work
* [ ] Blockquotes work
* [ ] Links work
* [ ] Images work
* [ ] External image URLs work

## UI

* [ ] Existing design preserved
* [ ] Navbar works
* [ ] Dark mode works
* [ ] Light mode works
* [ ] Theme persists after refresh
* [ ] TOC works
* [ ] Copy code works
* [ ] Back-to-top works
* [ ] Reading progress works if previously implemented
* [ ] Previous/next navigation works

## Security

* [ ] DOMPurify remains active
* [ ] Unsanitized HTML is never rendered
* [ ] Existing security behavior is preserved

## Deployment

* [ ] `npm run build` succeeds
* [ ] `dist/` contains static assets
* [ ] Application works on static hosting
* [ ] SPA fallback works

---

# 41. Final Architecture

The desired architecture is:

```text
                  React Application
                          │
                          ▼
                        App
                          │
                ┌─────────┴─────────┐
                │                   │
            HomePage         DocumentationPage
                │                   │
        DocumentList        ┌──────┴──────┐
                            │             │
                      DocumentHeader  MarkdownRenderer
                            │             │
                            │         Marked
                            │             │
                            │         DOMPurify
                            │             │
                            └──────┬──────┘
                                    │
                          DocumentNavigation
```

Supporting layer:

```text
React
│
├── Components
├── Hooks
│    ├── useDocument
│    ├── useTheme
│    └── useRoute
│
├── Services
│    ├── documentService
│    └── manifestService
│
└── Utils
    ├── router
    └── markdown
```

---

# 42. Success Criteria

The migration is successful when:

> The application behaves the same as the current implementation from the user's perspective, while the internal codebase becomes significantly easier to understand, maintain, extend, and debug.

The primary improvement should be architectural clarity.

A developer should be able to answer:

* "Where is routing?" → router
* "Where is document fetching?" → document service / useDocument
* "Where is Markdown rendering?" → MarkdownRenderer
* "Where is theme logic?" → useTheme
* "Where is navigation?" → DocumentNavigation
* "Where is the homepage?" → HomePage
* "Where is the documentation page?" → DocumentationPage
* "Where are reusable UI elements?" → components

Avoid recreating the complexity of the existing Vanilla JS implementation inside React.

The migration should make the codebase **simpler than the current implementation**, not merely replace `.js` files with `.jsx` files.