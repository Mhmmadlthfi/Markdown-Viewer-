# Improvement — Code Block Font Customization

## 1. Overview

Lakukan improvement pada typography **code block** pada Markdown Documentation Renderer.

Saat ini code block masih menggunakan font code/default monospace yang digunakan oleh aplikasi.

Saya ingin mengubah font khusus untuk **code block** menjadi:

```text
Source Code Pro
```

Tujuannya agar tampilan source code lebih nyaman dibaca dan lebih sesuai dengan preferensi visual yang diinginkan.

---

# 2. Important Scope

Perubahan ini **hanya berlaku untuk Code Block**, bukan seluruh elemen code.

Yang dimaksud Code Block adalah fenced Markdown code seperti:

```javascript
const user = await getUser();

console.log(user);
```
atau:

```php
$user = User::find($id);
```

Sedangkan **inline code** seperti:

```markdown
Gunakan method `find()` untuk mengambil data.
```

TIDAK perlu diubah font-nya.

---

# 3. Expected Result

### Code Block

Gunakan:

```text
Source Code Pro
```

Contoh:

```text
┌──────────────────────────────────────────┐
│ const user = await User.find(id);        │
│                                          │
│ console.log(user);                       │
└──────────────────────────────────────────┘
```

Typography code di dalam block harus menggunakan:

```css
font-family: 'Source Code Pro', monospace;
```

atau pendekatan Tailwind/theme yang setara.

---

# 4. Inline Code

Jangan mengubah typography inline code.

Contoh:

```markdown
Gunakan `User::find()` untuk mengambil data.
```

Inline code harus tetap menggunakan styling existing.

Jangan menerapkan:

```text
Source Code Pro
```

ke seluruh elemen:

```css
code
```

jika selector tersebut juga memengaruhi inline code.

Prioritaskan selector/class khusus untuk code block.

---

# 5. Font Loading

Periksa terlebih dahulu bagaimana project saat ini mengelola font.

Jika project menggunakan CDN untuk font, gunakan CDN yang sesuai untuk:

```text
Source Code Pro
```

Jika project sudah memiliki mekanisme font loading yang dapat digunakan kembali, prioritaskan mekanisme tersebut.

Jangan menambahkan dependency JavaScript baru hanya untuk font.

Font hanya membutuhkan CSS/font loading.

---

# 6. Recommended Font

Gunakan:

```text
Source Code Pro
```

Prioritaskan weight yang sesuai untuk code readability.

Default recommendation:

```text
400
```

Untuk syntax highlighting atau emphasis, weight lain boleh digunakan jika memang sudah didukung oleh syntax highlighting/theme yang digunakan.

Jangan membuat seluruh code block menjadi bold.

---

# 7. Tailwind Compatibility

Project menggunakan Tailwind CSS.

Gunakan pendekatan yang paling konsisten dengan konfigurasi Tailwind yang sudah ada.

Jika memungkinkan, definisikan font melalui theme/configuration sehingga dapat digunakan sebagai utility.

Contoh konsep:

```text
font-code
```

yang menghasilkan:

```css
font-family: 'Source Code Pro', monospace;
```

Namun jangan memaksakan perubahan Tailwind configuration jika custom CSS yang sederhana sudah lebih sesuai dengan architecture existing.

---

# 8. Code Block Selector

Sebelum implementasi, inspect terlebih dahulu hasil HTML dari Markdown renderer.

Cari struktur actual code block.

Contoh kemungkinan:

```html
<pre>
    <code class="language-javascript">
        ...
    </code>
</pre>
```

Jika struktur tersebut digunakan, styling sebaiknya diarahkan secara spesifik pada code block:

```css
pre code {
    font-family: 'Source Code Pro', monospace;
}
```

Namun sesuaikan dengan struktur actual project.

Jangan mengubah selector secara global jika selector tersebut juga digunakan oleh inline code.

---

# 9. Preserve Syntax Highlighting

Perubahan font tidak boleh merusak syntax highlighting.

Existing syntax highlighting harus tetap berfungsi:

* JavaScript
* TypeScript
* PHP
* HTML
* CSS
* JSON
* Bash
* SQL
* dan language lain yang sudah didukung

Contoh:

```javascript
const user = await User.find(id);
console.log(user);
```

Syntax highlighting:

```text
tetap sama
```

Yang berubah hanya:

```text
font family
```

---

# 10. Preserve Existing Code Block Styling

Jangan melakukan redesign code block.

Pertahankan seluruh styling existing seperti:

* Background
* Border
* Border radius
* Padding
* Syntax highlighting colors
* Language label
* Copy button
* Line numbers jika ada
* Horizontal scrolling
* Vertical scrolling jika ada
* Hover state
* Dark mode
* Light mode

Improvement ini hanya mengubah typography/font.

---

# 11. Dark Mode

Pastikan `Source Code Pro` bekerja dengan baik pada:

```text
Light Mode
Dark Mode
```

Tidak perlu membuat font berbeda untuk masing-masing theme.

Yang boleh berbeda tetap:

```text
color
background
syntax highlighting
```

sesuai existing theme.

Font tetap:

```text
Source Code Pro
```

---

# 12. Font Rendering

Perhatikan readability.

Source code biasanya memiliki karakter seperti:

```text
0 O
1 l I
{ }
[ ]
( )
=> 
::
```

Pastikan font rendering tetap nyaman dan tidak terlalu kecil.

Jangan mengubah:

```text
font-size
line-height
letter-spacing
```

kecuali memang diperlukan untuk membuat Source Code Pro terlihat proporsional dengan styling existing.

Jika existing typography sudah terlihat baik setelah font diganti, jangan melakukan perubahan tambahan.

---

# 13. Responsive Behavior

Pastikan perubahan font tidak merusak responsive behavior.

Code block harus tetap dapat:

* Horizontal scroll
* Dibaca pada layar kecil
* Tidak menyebabkan page overflow

Contoh pada mobile:

```text
┌──────────────────────────┐
│ const user = await ... → │
│                          │
└──────────────────────────┘
```

Gunakan behavior scrolling existing.

Jangan mengubah overflow behavior hanya karena perubahan font.

---

# 14. Font Loading Performance

Karena aplikasi merupakan static documentation renderer, hindari loading font yang tidak diperlukan.

Jika menggunakan Google Fonts atau CDN, hanya load weight/style yang benar-benar digunakan.

Prioritaskan:

```text
Source Code Pro Regular 400
```

Jika syntax highlighting membutuhkan weight lain, tambahkan hanya jika diperlukan.

Jangan load seluruh variant Source Code Pro.

---

# 15. Fallback

Tetap gunakan fallback monospace.

Contoh:

```css
font-family: 'Source Code Pro', monospace;
```

Jika Source Code Pro gagal dimuat, browser tetap harus menggunakan:

```text
monospace
```

sehingga code block tidak kehilangan typography yang sesuai.

---

# 16. Avoid Global Code Styling

Jangan melakukan perubahan seperti:

```css
* {
    font-family: 'Source Code Pro';
}
```

atau:

```css
code {
    font-family: 'Source Code Pro';
}
```

jika selector tersebut menyebabkan inline code ikut berubah.

Target hanya:

```text
Markdown Code Block
```

---

# 17. Example

Input Markdown:

````markdown
# Example

Gunakan method `User::find()` untuk mengambil user.

```php
$user = User::find($id);

if ($user) {
    return $user;
}
```
````

Expected:

```text
Inline code
User::find()
    ↓
Existing inline-code font/style
```

Sedangkan:

```text
Code Block
$user = User::find($id);

if ($user) {
    return $user;
}
    ↓
Source Code Pro
```

---

# 18. Architecture

Sebelum melakukan perubahan:

1. Inspect Markdown renderer.
2. Identifikasi component yang melakukan rendering `<pre>` / `<code>`.
3. Identifikasi apakah syntax highlighting menggunakan library tertentu.
4. Identifikasi stylesheet yang mengatur code block.
5. Identifikasi bagaimana font existing di-load.
6. Implementasikan perubahan pada layer typography yang paling tepat.

Jangan membuat component baru jika tidak diperlukan.

Jangan mengubah Markdown parsing logic.

Jangan mengubah syntax highlighting logic.

---

# 19. Acceptance Criteria

* [ ] Code block menggunakan `Source Code Pro`.
* [ ] Inline code tidak ikut berubah.
* [ ] Syntax highlighting tetap berfungsi.
* [ ] Copy code tetap berfungsi.
* [ ] Language label tetap berfungsi.
* [ ] Horizontal scrolling tetap berfungsi.
* [ ] Light Mode tetap baik.
* [ ] Dark Mode tetap baik.
* [ ] Responsive behavior tidak berubah.
* [ ] Existing code block background/styling tidak berubah.
* [ ] Tidak ada dependency JavaScript baru.
* [ ] Font memiliki monospace fallback.
* [ ] Production build berhasil.
* [ ] Tidak ada console error.

---

# 20. Final Requirement

Implementasikan perubahan dengan prinsip:

```text
Markdown
   ↓
Code Block
   ↓
Existing Renderer
   ↓
Existing Syntax Highlighting
   ↓
Existing Styling
   ↓
ONLY CHANGE FONT
   ↓
Source Code Pro
```

Jangan melakukan redesign terhadap code block.

Tujuan improvement ini sederhana:

> **Membuat source code pada documentation page menggunakan Source Code Pro agar lebih nyaman dan enak dibaca, tanpa mengubah behavior maupun desain code block yang sudah ada.**