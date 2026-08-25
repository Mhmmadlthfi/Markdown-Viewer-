# Improvement Specification — User Reading Mode

## 1. Overview

Add a new **User Reading Mode** to the existing React-based Markdown Documentation Renderer.

The current application is designed primarily as a documentation management/renderer tool for the developer. It currently provides:

- Documentation homepage
- Documentation list
- Individual documentation pages
- Previous/Next navigation
- "All Documents" navigation
- Markdown rendering
- Table of Contents
- Dark/light mode
- Other existing documentation features

The new requirement is to support a special mode intended for end users who receive a specific documentation link.

Example:

```text
/#/read/pembaruan-fitur-halaman-products
```

When a user opens a document using the `/read/` route, the application must enter **User Reading Mode**.

In this mode, the user should focus only on the specific documentation that was shared with them.

---

# 2. Important Concept

User Reading Mode is **NOT an authentication or authorization system**.

There is intentionally:

* No login
* No authentication
* No user account
* No permission system
* No backend authorization
* No access token

The mode exists only to control the **navigation experience and user focus**.

Therefore:

> User Reading Mode must not be considered a security mechanism.

A user who understands the application's URL structure may still access:

```text
/#/
```

or:

```text
/#/pembaruan-fitur-halaman-products
```

or other documentation routes.

This is acceptable for the current internal-company use case.

---

# 3. Primary Goal

When a specific documentation URL is shared with a user:

```text
/#/read/pembaruan-fitur-halaman-products
```

the user should see only that documentation page without navigation that exposes other documentation.

The main purpose is:

> "User receives one documentation link and focuses on reading that documentation only."

---

# 4. URL Structure

Introduce a dedicated reading route:

```text
/#/read/:slug
```

Example:

```text
/#/read/pembaruan-fitur-halaman-products
```

Where:

```text
read
```

indicates User Reading Mode.

And:

```text
pembaruan-fitur-halaman-products
```

is the documentation slug.

---

# 5. Existing Developer Route

The existing developer/documentation route must continue working.

Example:

```text
/#/pembaruan-fitur-halaman-products
```

This remains the normal documentation mode.

Normal mode retains all existing developer-oriented navigation.

Conceptually:

```text
Normal Mode
/#/document-slug

User Reading Mode
/#/read/document-slug
```

---

# 6. Mode Detection

The router should detect the mode based on the URL.

Conceptually:

```javascript
if (path.startsWith('/read/')) {
    return {
        type: 'documentation',
        mode: 'reading',
        slug: ...
    };
}

if (path.startsWith('/')) {
    return {
        type: 'documentation',
        mode: 'developer',
        slug: ...
    };
}
```

The exact implementation may differ.

Prefer returning explicit route metadata rather than making components inspect `window.location` directly.

For example:

```javascript
{
    type: 'documentation',
    mode: 'reading',
    slug: 'pembaruan-fitur-halaman-products'
}
```

versus:

```javascript
{
    type: 'documentation',
    mode: 'developer',
    slug: 'pembaruan-fitur-halaman-products'
}
```

---

# 7. DocumentationPage

The existing `DocumentationPage` should support both modes.

Do NOT duplicate the entire page.

Avoid creating:

```text
DeveloperDocumentationPage
UserDocumentationPage
```

unless there is a strong architectural reason.

Prefer:

```jsx
<DocumentationPage
    slug={slug}
    mode={mode}
/>
```

or equivalent route/context-based handling.

The Markdown rendering itself should remain identical.

---

# 8. User Reading Mode UI

When:

```text
mode === 'reading'
```

the following navigation elements must be hidden.

## Hide:

### All Documents

Do not show:

```text
← Semua Dokumen
```

or any equivalent button/link that navigates to the documentation homepage.

### Previous

Hide:

```text
← Previous
```

### Next

Hide:

```text
Next →
```

The user should not be able to navigate to adjacent documentation through the UI.

---

# 9. Developer Mode

When:

```text
mode === 'developer'
```

everything should remain exactly as it currently works.

The developer should still have:

```text
Documentation Home
        ↓
Documentation List
        ↓
Document
        ↓
Previous / Next
```

and:

```text
All Documents
```

navigation.

Do not remove existing developer functionality.

---

# 10. User Reading Mode Layout

The page should look approximately like:

```text
┌─────────────────────────────────────────────┐
│ Documentation                      ☀ / ☾   │
├─────────────────────────────────────────────┤
│                                             │
│        Pembaruan Fitur Halaman Products     │
│                                             │
│        25 August 2026                       │
│                                             │
│        Markdown content...                  │
│        Markdown content...                  │
│        Markdown content...                  │
│                                             │
│        [code example]                       │
│                                             │
│        Screenshot                           │
│                                             │
│        Markdown content...                  │
│                                             │
└─────────────────────────────────────────────┘
```

There should be no bottom navigation exposing:

```text
Previous
Next
All Documents
```

---

# 11. Preserve Existing Features

User Reading Mode must NOT disable functionality that is useful for reading the current document.

The following should continue to work:

* Markdown rendering
* Headings
* Paragraphs
* Lists
* Tables
* Blockquotes
* Code blocks
* Syntax highlighting
* Copy code
* Images
* External image URLs
* Table of Contents
* Smooth scrolling
* Reading progress
* Back to top
* Dark mode
* Light mode
* Theme persistence
* Responsive design

Only cross-document navigation should be restricted.

---

# 12. Table of Contents

The Table of Contents should remain available in User Reading Mode.

The TOC only navigates within the current document.

For example:

```text
Table of Contents

1. Overview
2. New Product Feature
3. Configuration
4. Example
```

Clicking:

```text
3. Configuration
```

should still navigate within the same document.

This is NOT considered navigation to another documentation page.

---

# 13. Navbar

The existing navbar may remain.

However, any navbar item that leads to the documentation homepage should be hidden or disabled in User Reading Mode.

For example, if the navbar currently contains:

```text
Documentation
```

and clicking it leads to:

```text
/#/
```

then this navigation should not be available in User Reading Mode.

The exact UI behavior should follow the existing design.

Recommended behavior:

```text
Developer Mode

[Documentation] [Theme]

User Reading Mode

[Documentation Title / Brand] [Theme]
```

Do not expose an obvious "All Documents" navigation item.

---

# 14. Theme Toggle

The theme toggle should remain available.

User Reading Mode must still allow:

```text
Light
Dark
```

because theme preference is a reading preference and does not expose other documents.

---

# 15. Direct URL Behavior

The following should work directly:

```text
/#/read/pembaruan-fitur-halaman-products
```

The application should:

1. Parse the URL
2. Detect `read` mode
3. Extract the slug
4. Load the document metadata
5. Fetch the Markdown
6. Render the documentation
7. Hide cross-document navigation

---

# 16. Refresh Behavior

Refreshing:

```text
/#/read/pembaruan-fitur-halaman-products
```

must remain in User Reading Mode.

The mode must not depend on temporary React state only.

The URL is the source of truth.

---

# 17. Browser Back/Forward

Browser navigation must continue working.

Example:

```text
/#/read/document-a
```

↓

user changes URL/navigation somehow

↓

```text
/#/document-a
```

The application should correctly recognize the mode change.

Likewise, browser Back/Forward operations must correctly update:

* Current document
* Current mode
* Navigation visibility

---

# 18. No Duplication of Markdown Files

Do NOT create separate Markdown files for reading mode.

There should still be only one source document.

Example:

```text
/docs/
└── pembaruan-fitur-halaman-products.md
```

Both:

```text
/#/pembaruan-fitur-halaman-products
```

and:

```text
/#/read/pembaruan-fitur-halaman-products
```

must load the same Markdown file.

Only the presentation/navigation mode differs.

---

# 19. Manifest

The existing manifest structure should not need to change.

For example:

```json
{
    "documents": [
        {
            "slug": "pembaruan-fitur-halaman-products",
            "file": "/docs/pembaruan-fitur-halaman-products.md",
            "title": "Pembaruan Fitur Halaman Products",
            "description": "Pembaruan fitur pada halaman Products.",
            "date": "2026-08-25"
        }
    ]
}
```

The same metadata is used in both modes.

---

# 20. Route Model

Recommended conceptual route model:

```javascript
{
    type: 'home'
}
```

Normal documentation:

```javascript
{
    type: 'documentation',
    mode: 'developer',
    slug: 'pembaruan-fitur-halaman-products'
}
```

User Reading Mode:

```javascript
{
    type: 'documentation',
    mode: 'reading',
    slug: 'pembaruan-fitur-halaman-products'
}
```

Not found:

```javascript
{
    type: 'not-found'
}
```

This makes the mode explicit and avoids components guessing the current mode.

---

# 21. Component Behavior

Components that expose cross-document navigation should receive the current mode.

Example:

```jsx
<DocumentNavigation
    mode={mode}
    previous={previous}
    next={next}
/>
```

Then:

```jsx
if (mode === 'reading') {
    return null;
}
```

or equivalent conditional rendering.

Similarly, the "All Documents" link should respect the mode.

Avoid scattering conditions everywhere:

```javascript
if (window.location.pathname.includes('/read/')) ...
```

Do NOT perform URL string checks throughout the application.

The router should determine the mode once.

---

# 22. Recommended React Pattern

Prefer:

```jsx
function DocumentationPage({ route }) {
    const { slug, mode } = route;

    return (
        <PageLayout mode={mode}>
            <DocumentHeader />

            <MarkdownRenderer />

            {mode === 'developer' && (
                <DocumentNavigation />
            )}
        </PageLayout>
    );
}
```

This keeps the distinction explicit.

---

# 23. Future Extensibility

Design the mode abstraction so that future modes can be added without rewriting the router.

For example:

```text
developer
reading
```

Future possibilities:

```text
preview
print
embed
```

Do NOT implement those future modes now.

Only ensure that the current architecture does not make future extension unnecessarily difficult.

---

# 24. Optional Reading Mode Indicator

An optional subtle indicator may be added if it fits the current UI.

Example:

```text
Reading Documentation
```

However, this is NOT required.

The UI should remain clean.

Do not add a large banner that distracts from the documentation.

---

# 25. UX Principle

The core UX principle is:

> The link shared with the user should open directly to the intended documentation and keep the user's attention on that documentation.

The user should not be presented with obvious navigation toward:

* Other documentation
* Documentation homepage
* Previous documentation
* Next documentation

But the user should still be able to:

* Read
* Scroll
* Use TOC
* Copy code
* View images
* Switch theme
* Navigate within the current document

---

# 26. Important Security Disclaimer

This feature must NOT be described in the UI or code as:

```text
Access Control
Authorization
Permission
Security
Private Route
Protected Route
```

because it provides none of those guarantees.

Use terminology such as:

```text
Reading Mode
User Reading Mode
Focused Reading Mode
```

The application intentionally remains publicly accessible.

---

# 27. Example

Developer opens:

```text
/#/pembaruan-fitur-halaman-products
```

Result:

```text
Documentation Page

[← Semua Dokumen]

Content...

[← Previous]              [Next →]
```

User receives:

```text
/#/read/pembaruan-fitur-halaman-products
```

Result:

```text
Documentation Page

Content...

(no "Semua Dokumen")
(no Previous)
(no Next)
```

The user can still:

```text
TOC
↓
Section 1
Section 2
Section 3
```

but cannot navigate to another document through the documentation UI.

---

# 28. Acceptance Criteria

## Developer Mode

* [ ] Existing documentation URLs continue working.
* [ ] Documentation homepage remains available.
* [ ] Documentation list remains available.
* [ ] "Semua Dokumen" remains available.
* [ ] Previous navigation remains available.
* [ ] Next navigation remains available.
* [ ] All existing features remain functional.

## User Reading Mode

* [ ] `/#/read/:slug` is recognized.
* [ ] Correct Markdown is loaded.
* [ ] Correct document metadata is displayed.
* [ ] "Semua Dokumen" is hidden.
* [ ] Previous is hidden.
* [ ] Next is hidden.
* [ ] Homepage navigation is hidden from the navbar if applicable.
* [ ] TOC remains functional.
* [ ] Markdown remains fully functional.
* [ ] Copy code remains functional.
* [ ] Images remain functional.
* [ ] Dark/light mode remains functional.
* [ ] Theme persistence remains functional.
* [ ] Refresh preserves User Reading Mode.
* [ ] Browser Back/Forward correctly updates the mode.
* [ ] Invalid reading URL displays the existing 404 page.

## Architecture

* [ ] No duplicate Markdown files.
* [ ] No duplicate DocumentationPage implementation.
* [ ] Router is the source of truth for mode detection.
* [ ] Components do not independently parse `window.location`.
* [ ] No authentication system is introduced.
* [ ] No backend changes are required.
* [ ] Existing developer functionality is not removed.

---

# 29. Final Architecture

The target routing architecture becomes:

```text
                         App
                          │
                       Router
                          │
             ┌────────────┼────────────┐
             │            │            │
             ▼            ▼            ▼
           Home       Documentation   404
                          │
                    ┌─────┴─────┐
                    │           │
                    ▼           ▼
                Developer     Reading
                  Mode         Mode
                    │           │
                    │           │
                    ▼           ▼
              Full Navigation  Focused UI
                    │           │
              ┌─────┼─────┐     │
              │     │     │     │
              ▼     ▼     ▼     ▼
             Home Prev Next   Content
```

The most important distinction is:

```text
Developer Mode
    ↓
Full documentation navigation

User Reading Mode
    ↓
Current document only
```

---

# 30. Final Requirement

Implement this improvement with minimal changes to the existing architecture.

Do not redesign the application.

Do not modify the Markdown rendering pipeline unless necessary.

Do not modify the existing document structure.

Do not introduce authentication.

Do not introduce backend functionality.

The primary change is:

```text
URL
 ↓
Router
 ↓
Mode
 ↓
Conditional navigation UI
```

The existing application should remain fully usable as a developer documentation tool, while `/read/:slug` provides a focused reading experience for users who receive a specific documentation link.

````

### Kenapa saya memilih `/read/:slug` daripada misalnya query parameter?

Ada beberapa alternatif:

```text
/#/pembaruan-fitur-halaman-products?mode=reading
````

atau:

```text
/#/pembaruan-fitur-halaman-products?readonly=true
```

tetapi saya lebih menyukai:

```text
/#/read/pembaruan-fitur-halaman-products
```

karena **semantik URL-nya sangat jelas**. Agent dan developer lain yang melihat route tersebut langsung tahu bahwa ini adalah mode membaca.

Selain itu, nanti kalau suatu saat kebutuhanmu berubah:

```text
/#/read/...
```

→ user-facing

```text
/#/...
```

→ developer

maka mental model-nya sangat sederhana.

Dan yang paling penting, saya **tidak menyarankan benar-benar menghapus atau memblokir route Home dari mode reading**. Cukup hilangkan affordance/navigation-nya. Kalau user mengetik `/#/` secara manual, biarkan Home terbuka. Itu konsisten dengan tujuanmu: **membatasi UX, bukan membatasi akses**.

Untuk kebutuhan internal perusahaan seperti yang kamu jelaskan, menurut saya ini adalah solusi yang **sederhana, proporsional, dan tidak overengineering**.
