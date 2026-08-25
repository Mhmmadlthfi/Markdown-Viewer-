PRD — Mini Markdown Renderer & Documentation Viewer

1. Overview

1.1 Nama Project

Mini Markdown Renderer

1.2 Tujuan

Membangun sebuah static web application sederhana yang digunakan untuk menampilkan satu atau beberapa file Markdown (".md") sebagai halaman dokumentasi yang memiliki tampilan modern, nyaman dibaca, responsive, dan memiliki custom visual styling.

Aplikasi ditujukan untuk kebutuhan dokumentasi perubahan/penyesuaian sistem kepada user.

Contoh penggunaan:

«Developer melakukan perubahan cukup banyak pada sistem → membuat "changes.md" → deploy project → user menerima URL dokumentasi melalui WhatsApp.»

Project tidak dimaksudkan menjadi documentation platform kompleks seperti GitBook, Docusaurus, atau VitePress.

1.3 Prinsip Utama

- Simple
- Lightweight
- Static
- Mudah dideploy
- Tidak membutuhkan database
- Tidak membutuhkan backend/API
- Markdown menjadi source of truth
- Tampilan modern dan nyaman dibaca
- Mudah dikustomisasi melalui CSS/Tailwind
- Bisa dikembangkan di masa depan tanpa harus rewrite total

---

2. Target User

Target utama adalah user/client non-teknis yang perlu membaca dokumentasi perubahan atau penyesuaian sistem.

User tidak diasumsikan memahami:

- Markdown
- Git
- repository
- programming
- syntax code

Oleh karena itu, hasil render harus terasa seperti documentation website, bukan seperti raw Markdown atau halaman GitHub.

---

3. User Story

User

Sebagai user sistem, saya ingin membaca dokumentasi perubahan sistem melalui sebuah URL sehingga saya dapat memahami perubahan dan langkah yang perlu dilakukan tanpa harus menerima penjelasan panjang melalui WhatsApp.

Developer/Admin

Sebagai developer, saya ingin cukup mengubah file Markdown lalu melakukan build/deploy sehingga saya tidak perlu membuat HTML secara manual setiap kali membuat dokumentasi baru.

---

4. Scope

4.1 In Scope

Project harus mendukung:

- Rendering Markdown
- Custom styling Markdown
- Responsive layout
- Light mode
- Dark mode
- Toggle dark/light mode
- Navbar sederhana
- Table of Contents
- Smooth scrolling
- Anchor link pada heading
- Inline code styling
- Code block styling
- Syntax highlighting
- Blockquote styling
- Table styling
- Image rendering
- Link rendering
- Ordered/unordered list
- Task list jika memungkinkan
- Copy code button
- Mobile-friendly layout
- Custom font
- Static build menggunakan Vite
- Production build menghasilkan folder "dist"
- Semua dependency pihak ketiga yang memungkinkan menggunakan CDN atau package build yang menghasilkan static assets
- Tidak membutuhkan backend

---

5. Out of Scope

Tidak perlu membuat:

- Authentication
- User management
- Database
- CMS
- Markdown editor
- Admin dashboard
- API
- Comment system
- Search backend
- Version control UI
- Multi-user editing
- Documentation versioning
- Real-time collaboration

Project harus tetap kecil dan mudah dipahami.

---

6. Technology Stack

6.1 Core

Gunakan:

- HTML
- JavaScript
- Tailwind CSS
- Markdown
- Vite

Tidak perlu menggunakan React, Vue, Laravel, atau framework frontend besar.

Vite digunakan terutama sebagai build tool.

Arsitektur aplikasi harus tetap vanilla JavaScript sebisa mungkin.

---

7. Markdown Renderer

Gunakan:

Marked.js

Marked digunakan untuk mengubah Markdown menjadi HTML.

Contoh flow:

changes.md
    ↓
fetch()
    ↓
Markdown string
    ↓
Marked
    ↓
HTML
    ↓
DOMPurify
    ↓
DOM

Marked secara resmi mendukung rendering Markdown di browser.

Security Requirement

Jangan langsung memasukkan hasil "marked.parse()" ke "innerHTML" tanpa sanitasi.

Gunakan DOMPurify:

const html = marked.parse(markdown);
const sanitizedHtml = DOMPurify.sanitize(html);

content.innerHTML = sanitizedHtml;

Hal ini penting karena Marked sendiri tidak melakukan sanitasi terhadap output HTML.

---

8. Syntax Highlighting

Gunakan library syntax highlighting seperti:

Highlight.js

Tujuannya agar code block seperti:

```php
$user = User::find($id);

return $user;
```

dirender menjadi code block dengan syntax highlighting.

Contoh bahasa yang sebaiknya didukung:

- PHP
- JavaScript
- TypeScript
- HTML
- CSS
- SQL
- JSON
- Bash/Shell
- Java
- Python

Tidak perlu memuat seluruh bahasa Highlight.js jika dapat menggunakan build yang hanya memuat bahasa yang dibutuhkan.

---

# 9. Font

Gunakan font family:

```css
font-family: 'General', sans-serif;
```

Gunakan General sebagai primary font family untuk UI dan content.

Jika font tersebut membutuhkan file font lokal, struktur asset dapat dibuat:

src/
└── assets/
    └── fonts/
        └── General/
            ├── General-Regular.woff2
            ├── General-Medium.woff2
            ├── General-Semibold.woff2
            └── General-Bold.woff2

Gunakan "@font-face".

Jika font "General" tersedia melalui external font provider, gunakan provider tersebut.

Jangan mengandalkan font yang tidak tersedia di browser tanpa fallback.

Fallback:

font-family: 'General', ui-sans-serif, system-ui, sans-serif;

---

10. Styling Philosophy

Tampilan harus terinspirasi dari modern documentation/product website.

Bukan sekadar:

«Markdown → HTML → default browser styling.»

Visual hierarchy harus jelas.

Prioritas:

1. Readability
2. Typography
3. Spacing
4. Visual hierarchy
5. Code readability
6. Subtle decoration
7. Dark mode
8. Responsive behavior

Hindari desain yang terlalu ramai.

Target visual:

Clean + modern + developer-friendly + professional

---

11. Markdown Styling

Semua Markdown element harus memiliki styling custom.

11.1 Heading

H1:

- besar
- bold
- memiliki visual hierarchy kuat
- spacing besar di atas dan bawah

H2:

- jelas sebagai section utama
- dapat memiliki border/subtle accent jika diperlukan

H3:

- lebih kecil
- tetap memiliki hierarchy

Contoh hierarchy:

H1
    H2
        H3
            paragraph

Heading jangan terlalu berdekatan dengan content sebelumnya.

---

12. Inline Code

Inline code adalah salah satu elemen yang harus memiliki custom styling yang cukup menonjol.

Contoh:

Gunakan `APP_ENV=production`.

Target visual:

- background soft pink/purple
- text pink/purple
- rounded corner
- sedikit horizontal padding
- sedikit vertical padding
- font monospace
- tidak terlalu mencolok

Contoh visual concept:

Gunakan [ APP_ENV=production ].

Gunakan custom CSS/Tailwind untuk menghasilkan appearance seperti modern documentation website.

Jangan menggunakan default browser "<code>" styling.

---

13. Code Block

Code block harus terlihat seperti modern code editor.

Contoh:

$user = User::find($id);

return $user;

Styling:

- dark background pada light mode maupun dark mode
- rounded corners
- horizontal scrolling jika code terlalu panjang
- syntax highlighting
- padding yang cukup
- monospace font
- language indicator jika tersedia
- copy button

Contoh layout:

┌──────────────────────────────────────┐
│ PHP                         Copy     │
├──────────────────────────────────────┤
│ $user = User::find($id);             │
│                                      │
│ return $user;                        │
└──────────────────────────────────────┘

---

14. Copy Code Button

Setiap code block sebaiknya memiliki tombol:

Copy

Ketika berhasil:

Copy

berubah sementara menjadi:

Copied!

Setelah beberapa detik kembali menjadi:

Copy

Gunakan Clipboard API.

Jika Clipboard API tidak tersedia, berikan graceful fallback atau jangan menyebabkan halaman error.

---

15. Blockquote

Markdown:

> Informasi penting mengenai perubahan ini.

harus dirender sebagai informational callout.

Visual concept:

┌──────────────────────────────────────────┐
│ ℹ  Informasi                             │
│                                          │
│ Informasi penting mengenai perubahan.   │
└──────────────────────────────────────────┘

Gunakan accent color yang konsisten dengan design system.

---

16. Callout / Admonition

Jika memungkinkan, tambahkan dukungan sederhana terhadap custom callout syntax.

Contoh:

> [!NOTE]
> Informasi tambahan.

> [!WARNING]
> Perhatikan konfigurasi berikut.

> [!IMPORTANT]
> Perubahan ini wajib dilakukan.

Jenis minimal:

- NOTE
- TIP
- WARNING
- IMPORTANT

Jika implementasi custom syntax terlalu kompleks untuk versi pertama, fitur ini dapat dibuat sebagai enhancement setelah core renderer selesai.

---

17. Links

Link harus:

- mudah dikenali
- memiliki accent color
- memiliki hover state
- memiliki transition halus
- tetap accessible

External link dapat diberikan indicator kecil jika tidak mengganggu visual.

---

18. Images

Image Markdown:

![Screenshot](assets/images/screenshot.png)

harus memiliki:

- responsive width
- rounded corners
- subtle border
- optional shadow
- tidak overflow viewport

Jika gambar cukup besar, pertimbangkan fitur klik gambar untuk membuka versi lebih besar.

Lightbox bukan requirement utama dan dapat dianggap enhancement.

---

19. Tables

Table harus:

- responsive
- memiliki header yang jelas
- menggunakan alternating row atau subtle border
- horizontal scroll pada mobile
- tidak merusak layout jika content panjang

Contoh:

┌──────────────┬──────────────┬─────────────┐
│ Feature      │ Before       │ After       │
├──────────────┼──────────────┼─────────────┤
│ Login        │ Old          │ New         │
│ Dashboard    │ Basic        │ Improved    │
└──────────────┴──────────────┴─────────────┘

---

20. Lists

Support dan styling:

- unordered list
- ordered list
- nested list
- task list jika didukung parser

Spacing antar item harus nyaman dibaca.

---

21. Horizontal Rule

Markdown:

---

jangan menggunakan default browser appearance.

Gunakan subtle divider.

---

22. Navbar

Buat navbar kecil dan minimal.

Layout:

┌────────────────────────────────────────────────────┐
│ Documentation                    ☀ / ☾   ☰        │
└────────────────────────────────────────────────────┘

Navbar harus:

- fixed atau sticky di bagian atas
- memiliki backdrop/subtle border
- tidak terlalu tinggi
- responsive
- tetap terlihat ketika user scroll
- memiliki nama/logo sederhana

Contoh branding:

My Documentation

Nama harus mudah dikonfigurasi melalui satu configuration object.

---

23. Dark Mode

Sediakan toggle:

☀ Light
☾ Dark

atau icon-only button.

Behavior:

1. Default mengikuti "prefers-color-scheme".
2. User dapat override dengan toggle.
3. Preference disimpan di "localStorage".
4. Saat membuka kembali halaman, theme sebelumnya digunakan.

State:

system
light
dark

Minimal UI hanya membutuhkan:

Light / Dark

tetapi internal implementation boleh mempertimbangkan system preference.

---

24. Dark Mode Styling

Dark mode bukan hanya membalik background menjadi hitam.

Perhatikan:

- body background
- navbar
- content background
- heading
- paragraph
- inline code
- blockquote
- links
- table
- border
- image border
- code block
- scrollbar
- copy button
- hover state

Gunakan dark palette yang nyaman untuk membaca dalam waktu lama.

Hindari pure black "#000" sebagai background utama jika tidak diperlukan.

Gunakan dark neutral seperti:

#0f1115
#111318
#181b21

dan sesuaikan dengan design system.

---

25. Table of Contents

Tambahkan optional Table of Contents.

Untuk desktop:

┌──────────────────────────────┐
│ ON THIS PAGE                 │
│                              │
│ Introduction                 │
│ Configuration               │
│   Database                  │
│   Environment               │
│ Deployment                  │
└──────────────────────────────┘

TOC dibuat otomatis dari heading Markdown.

Behavior:

- klik heading → smooth scroll
- active section dapat diberikan subtle highlighting
- mobile dapat berubah menjadi collapsible section

Jika implementasi active section menggunakan IntersectionObserver, gunakan pendekatan tersebut daripada scroll event yang berat.

---

26. Reading Layout

Content tidak boleh menggunakan full width.

Gunakan maximum readable width.

Contoh:

viewport
────────────────────────────────────────

          ┌──────────────────────┐
          │                      │
          │ Documentation        │
          │                      │
          │ readable content     │
          │                      │
          └──────────────────────┘

────────────────────────────────────────

Target utama adalah readability.

Jangan membuat paragraph terlalu panjang secara horizontal.

---

27. Responsive Design

Harus mendukung:

- desktop
- tablet
- mobile

Pada desktop:

Navbar
────────────────────────────────────────
        TOC     CONTENT       ON PAGE

Pada mobile:

Navbar
──────────────

CONTENT

[On this page ▼]

Tidak boleh terjadi:

- horizontal overflow pada body
- text keluar viewport
- code block merusak layout
- table merusak layout
- image melebihi viewport

---

28. Smooth Scrolling

Implementasikan smooth scrolling untuk internal anchor.

Contoh:

Table of Contents
       ↓
# Configuration

Klik item harus melakukan smooth scroll ke section.

Perhatikan sticky navbar agar heading tidak tertutup ketika scroll.

Gunakan "scroll-margin-top" pada heading/content anchor.

---

29. Reading Progress Indicator

Sebagai enhancement yang direkomendasikan, tambahkan progress indicator kecil di bagian atas viewport.

Contoh:

████████████████░░░░░░

Indikator menunjukkan progress membaca dokumentasi.

Harus subtle dan tidak mengganggu.

Jika implementasi menambah complexity berlebihan, fitur dapat dibuat optional.

---

30. Back To Top

Jika dokumen panjang, tampilkan floating button:

↑

ketika user sudah melakukan scroll cukup jauh.

Klik:

↑

→ kembali ke bagian atas dengan smooth scrolling.

Button harus responsive dan tidak menutupi content.

---

31. Document Metadata

Tambahkan metadata sederhana di bawah title.

Contoh:

System Update
August 25, 2026 · 5 min read

Metadata harus configurable.

Tidak perlu backend untuk menghitung semuanya.

Minimal:

- title
- description
- date
- optional author/version

Configuration dapat berada di JavaScript.

---

32. Estimated Reading Time

Sebagai enhancement, hitung estimasi waktu membaca berdasarkan jumlah kata.

Contoh:

5 min read

Gunakan estimasi sederhana.

Tidak perlu library tambahan.

---

33. Search

Search full-text sederhana dapat dipertimbangkan.

Namun search bukan requirement utama untuk versi pertama karena targetnya hanya satu Markdown file.

Jika ditambahkan:

- search harus bekerja client-side
- tidak membutuhkan backend
- highlight hasil pencarian jika memungkinkan

Untuk MVP, boleh tidak diimplementasikan.

---

34. Markdown File

Default Markdown file:

docs/documentation.md

JavaScript melakukan:

fetch('/docs/documentation.md')

Kemudian:

fetch Markdown
      ↓
parse
      ↓
sanitize
      ↓
render

Nama/path file harus mudah dikonfigurasi.

Contoh:

const config = {
    markdownFile: '/docs/documentation.md',
    title: 'System Documentation',
};

---

35. Asset Path

Pastikan image relative path dari Markdown tetap dapat digunakan.

Contoh:

![Screenshot](./images/dashboard.png)

Struktur:

docs/
├── documentation.md
└── images/
    ├── dashboard.png
    └── settings.png

Build process harus mempertahankan struktur asset.

Jika perlu, buat strategi asset path yang konsisten agar deployment ke subdirectory tetap bekerja.

---

36. Project Structure

Rekomendasi:

markdown-renderer/
│
├── public/
│   └── docs/
│       ├── documentation.md
│       └── images/
│
├── src/
│   ├── main.js
│   ├── markdown.js
│   ├── theme.js
│   ├── toc.js
│   ├── code-copy.js
│   └── styles.css
│
├── index.html
├── package.json
├── vite.config.js
└── README.md

Jika implementation membutuhkan struktur berbeda, agent boleh menyesuaikan selama prinsip separation of concern tetap terjaga.

---

37. JavaScript Responsibility

Pisahkan logic secara sederhana.

"main.js"

Entry point.

Tanggung jawab:

- initialize application
- load Markdown
- initialize UI

"markdown.js"

Tanggung jawab:

- fetch Markdown
- parse Markdown
- sanitize output
- render content
- configure Markdown behavior

"theme.js"

Tanggung jawab:

- light/dark mode
- localStorage
- system preference
- toggle theme

"toc.js"

Tanggung jawab:

- generate TOC
- anchor handling
- active section

"code-copy.js"

Tanggung jawab:

- add copy buttons
- Clipboard API
- copied state

Jangan membuat seluruh logic di satu "main.js".

---

38. Tailwind CSS

Gunakan Tailwind CSS untuk styling UI.

Karena project akan dibuild menggunakan Vite, gunakan Tailwind melalui build process, bukan Tailwind Play CDN untuk production.

Tailwind Play CDN memang tersedia untuk development, tetapi dokumentasi Tailwind menyatakan bahwa Play CDN ditujukan untuk development dan bukan production.

Gunakan pendekatan Vite:

npm install tailwindcss @tailwindcss/vite

dan konfigurasi Tailwind sebagai Vite plugin.

Custom Markdown styling boleh menggunakan CSS biasa ketika selector element-based lebih mudah dikelola daripada utility classes.

Prinsip:

Tailwind
    ↓
UI components/layout

Custom CSS
    ↓
Rendered Markdown elements

Jangan memaksakan seluruh styling Markdown menggunakan utility class apabila menyebabkan kode menjadi sulit dipelihara.

---

39. Third-party Dependencies

Prioritaskan dependency yang ringan.

Recommended:

Markdown

marked

Sanitization

dompurify

Syntax highlighting

highlight.js

Styling

tailwindcss

Jika library memiliki CDN resmi/CDN package yang stabil, CDN dapat digunakan untuk runtime-only dependencies.

Namun karena project menggunakan Vite, dependency yang digunakan dalam source code dapat juga diinstall melalui npm dan dibundle ke static assets.

Jangan menjalankan dependency server-side pada production.

---

40. CDN Policy

Requirement:

«Semua plugin/library eksternal yang memungkinkan harus menggunakan CDN jika tidak memberikan keuntungan signifikan untuk dibundle.»

Namun jangan mengorbankan production reliability.

Agent harus membedakan:

Development dependency

Boleh:

npm install ...

Runtime external library

Jika menggunakan CDN, gunakan CDN yang stabil dan version-pinned.

Jangan menggunakan:

latest

pada production CDN URL.

Gunakan version spesifik.

---

41. Build

Project harus menyediakan:

npm install

kemudian:

npm run dev

untuk development.

Production:

npm run build

Output:

dist/

Folder "dist" harus bersifat self-contained dan dapat dipindahkan ke web server.

Target deployment:

Local machine
      ↓
npm run build
      ↓
dist/
      ↓
upload/copy
      ↓
existing public server
      ↓
user opens URL

---

42. Deployment

Server hanya perlu menjadi static file server.

Contoh:

https://example.com/docs/

atau:

http://PUBLIC-IP/docs/

Tidak perlu:

- Node.js runtime di production
- npm di production
- database
- API server

Node.js hanya dibutuhkan pada laptop developer untuk build.

---

43. Configuration

Buat configuration object terpusat.

Contoh konsep:

const config = {
    title: 'System Documentation',
    subtitle: 'System Update',
    markdownFile: '/docs/documentation.md',
    author: 'Development Team',
    date: '2026-08-25',
    showToc: true,
    showReadingProgress: true,
    showBackToTop: true,
};

Tujuannya agar developer tidak perlu mencari-cari banyak file untuk mengubah branding.

---

44. Branding

Branding harus mudah diubah.

Minimal:

- application name
- logo/icon
- accent color
- font
- favicon
- document title

Gunakan CSS variables/design tokens untuk warna utama.

Contoh konsep:

:root {
    --accent: ...;
    --accent-soft: ...;
    --background: ...;
    --foreground: ...;
}

Jangan hard-code warna di banyak tempat.

---

45. Visual Design

Gunakan visual style:

Modern SaaS Documentation

Karakter:

- clean
- minimal
- soft rounded corners
- subtle shadows
- generous whitespace
- readable typography
- restrained accent color
- smooth transitions
- professional

Hindari:

- gradient berlebihan
- animasi berlebihan
- terlalu banyak warna
- card pada setiap paragraph
- excessive shadows
- glassmorphism berat
- layout seperti dashboard admin

Dokumentasi harus tetap terasa seperti tempat membaca.

---

46. Accessibility

Minimal:

- semantic HTML
- button memiliki accessible label
- keyboard navigation
- focus state jelas
- color contrast memadai
- jangan menggunakan warna sebagai satu-satunya indikator
- dark/light mode tetap readable
- gambar memiliki alt text dari Markdown
- code copy button memiliki aria-label
- navbar tetap dapat digunakan melalui keyboard

---

47. Error Handling

Jika Markdown gagal dimuat:

Tampilkan UI yang jelas:

Unable to load documentation.

Please check the Markdown file path.

Jangan menampilkan blank page.

Jika terjadi parsing error:

Unable to render documentation.

Log detail ke console untuk developer.

User tidak perlu melihat stack trace.

---

48. Loading State

Saat Markdown sedang di-fetch:

Tampilkan loading state sederhana.

Contoh:

Loading documentation...

atau skeleton.

Jangan membuat loading animation kompleks.

---

49. Browser Support

Target:

- Chrome
- Edge
- Firefox
- Safari
- mobile browser modern

Tidak perlu mendukung browser lama yang sudah obsolete.

---

50. Performance

Karena hanya static documentation:

Target:

- initial load cepat
- tidak ada backend request selain asset/Markdown
- tidak ada framework runtime besar
- lazy-load image jika memungkinkan
- jangan memuat library yang tidak digunakan
- jangan memuat seluruh syntax language jika tidak dibutuhkan

---

51. SEO & Metadata

Tambahkan:

<title>System Documentation</title>
<meta name="description" content="System documentation">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

Jika dokumentasi tidak ditujukan untuk public search engine, tambahkan konfigurasi untuk mencegah indexing jika diperlukan.

---

52. Favicon

Sediakan favicon sederhana.

Minimal:

public/favicon.svg

Gunakan icon sederhana yang merepresentasikan documentation.

---

53. Print Support

Sebagai enhancement, tambahkan print stylesheet.

Jika user melakukan:

Ctrl + P

dokumentasi harus menjadi versi print-friendly.

Sembunyikan:

- navbar
- theme switcher
- TOC jika tidak diperlukan
- floating buttons
- copy buttons

Pertahankan:

- title
- content
- images
- code
- tables

---

54. Sample Markdown

Project harus menyediakan sample Markdown yang menunjukkan semua komponen.

Contoh minimal:

# System Update

Dokumentasi perubahan sistem.

## Overview

Penjelasan perubahan.

## Important

> [!IMPORTANT]
> Perubahan ini wajib dilakukan.

## Inline Code

Gunakan `APP_ENV=production`.

## Code

```php
$user = User::find($id);

return $user;

List

- Item pertama
- Item kedua
- Item ketiga

Table

Feature| Before| After
Login| Old| New
Dashboard| Basic| Improved

Image

"Dashboard" (./images/dashboard.png)

Links

"Open Documentation" (https://example.com)


Sample Markdown harus digunakan sebagai visual regression/demo page.

---

# 55. Acceptance Criteria

Project dianggap selesai apabila:

### Markdown

- [ ] Markdown dapat di-load dari file `.md`
- [ ] Heading bekerja
- [ ] Paragraph bekerja
- [ ] Bold/italic bekerja
- [ ] Inline code memiliki custom styling
- [ ] Code block bekerja
- [ ] Syntax highlighting bekerja
- [ ] List bekerja
- [ ] Table bekerja
- [ ] Blockquote bekerja
- [ ] Image bekerja
- [ ] Link bekerja
- [ ] Horizontal rule bekerja

### UI

- [ ] Navbar tersedia
- [ ] Dark/light mode tersedia
- [ ] Theme preference tersimpan
- [ ] Layout responsive
- [ ] Typography menggunakan General
- [ ] TOC tersedia
- [ ] Smooth scrolling bekerja
- [ ] Copy code bekerja
- [ ] Back-to-top tersedia
- [ ] Loading state tersedia
- [ ] Error state tersedia

### Build

- [ ] `npm run dev` bekerja
- [ ] `npm run build` bekerja
- [ ] `dist/` berhasil dibuat
- [ ] `dist/` dapat dijalankan melalui static web server
- [ ] Tidak membutuhkan Node.js di production
- [ ] Tidak membutuhkan database
- [ ] Tidak membutuhkan backend

---

# 56. Recommended MVP Priority

Agent coding harus mengerjakan berdasarkan prioritas berikut.

## Phase 1 — Core

1. Vite setup
2. Tailwind setup
3. Markdown loading
4. Marked integration
5. DOMPurify
6. Basic Markdown styling
7. General font
8. Responsive layout

## Phase 2 — Visual

1. Navbar
2. Light/dark mode
3. Custom inline code
4. Code block
5. Syntax highlighting
6. Tables
7. Blockquote/callout
8. Image styling

## Phase 3 — UX

1. TOC
2. Smooth scrolling
3. Copy code
4. Back-to-top
5. Reading progress
6. Reading time

## Phase 4 — Polish

1. Loading state
2. Error state
3. Accessibility
4. Print stylesheet
5. SEO metadata
6. Favicon
7. Performance optimization

---

# 57. Important Architectural Constraint

Jangan membuat project menjadi terlalu kompleks.

Ini adalah:

**Markdown Renderer**

bukan:

**Documentation Management System**

Tidak perlu:

```text
backend
database
authentication
API
CMS
admin dashboard

Source utama harus tetap:

Markdown file

Tujuan akhir:

Markdown
   ↓
Renderer
   ↓
Beautiful Documentation Page
   ↓
Static Build
   ↓
Server

---

58. Final Deliverable

Agent harus menghasilkan:

markdown-renderer/

dengan:

npm install
npm run dev
npm run build

dan production artifact:

dist/

yang dapat langsung dipindahkan ke existing public web server.

README harus menjelaskan:

1. Cara install
2. Cara development
3. Cara mengganti Markdown file
4. Cara menambahkan gambar
5. Cara mengganti title
6. Cara mengganti branding
7. Cara build
8. Cara deploy folder "dist"
9. Cara mengaktifkan/mengubah feature optional

---

59. Definition of Done

Project dianggap berhasil jika developer dapat melakukan:

1. Edit docs/documentation.md
        ↓
2. npm run build
        ↓
3. Copy dist/ ke server
        ↓
4. User membuka URL
        ↓
5. User mendapatkan documentation page

tanpa perlu menyentuh HTML untuk setiap perubahan dokumentasi.

Hasil akhirnya harus terasa seperti modern documentation viewer, bukan sekadar Markdown yang ditempel ke halaman HTML.