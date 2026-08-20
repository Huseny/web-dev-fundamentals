# 📄 01. HTML Fundamentals & Semantic Web

HTML (HyperText Markup Language) is the skeleton and backbone of every webpage. This module provides a practical, beginner-friendly foundation in structuring modern, accessible, and SEO-optimized web documents.

---

## 🎯 Learning Objectives

By the end of this module, you will be able to:
1. Understand the anatomy of an HTML document (`<!DOCTYPE html>`, `<html>`, `<head>`, `<body>`).
2. Write clean, **Semantic HTML** (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`) instead of generic `<div>` soup.
3. Construct interactive, accessible **Forms** with built-in validation attributes (`required`, `type`, `pattern`, `min/max`).
4. Embed rich multimedia (`<picture>`, `<video>`, `<audio>`, `<iframe>`) and structured data tables.
5. Apply core **Web Accessibility (a11y)** principles and essential **SEO meta tags**.

---

## 🧠 Mental Model for Beginners: "The Building Blueprint"

* **HTML** is the **Structure & Walls** (Rooms, doors, beams).
* **CSS** is the **Paint & Interior Design** (Colors, layout, furniture styling).
* **JavaScript** is the **Electricity & Plumbing** (Light switches, dynamic interactions).

```text
┌─────────────────────────────────────────────────────────┐
│                    <header> / <nav>                     │
├───────────────────────────────────────────┬─────────────┤
│                                           │             │
│                  <main>                   │   <aside>   │
│   ┌───────────────────────────────────┐   │  (Sidebar)  │
│   │             <article>             │   │             │
│   │   <h1>Title</h1>                  │   │             │
│   │   <p>Content...</p>               │   │             │
│   └───────────────────────────────────┘   │             │
│                                           │             │
├───────────────────────────────────────────┴─────────────┤
│                        <footer>                         │
└─────────────────────────────────────────────────────────┘
```

---

## 📂 Lessons & Examples in this Module

1. **[`01-semantic-structure.html`](./01-semantic-structure.html)**:
   - Full semantic layout template for a modern web page.
   - Head metadata (`viewport`, `charset`, SEO OpenGraph tags).
   - Headings hierarchy (`h1` through `h6`) and text formatting.
2. **[`02-forms-and-validation.html`](./02-forms-and-validation.html)**:
   - Form inputs (`text`, `email`, `password`, `number`, `date`, `radio`, `checkbox`, `file`).
   - Labels and association (`<label for="...">`).
   - HTML5 client-side validation (`required`, `pattern`, `minlength`).
3. **[`03-multimedia-and-tables.html`](./03-multimedia-and-tables.html)**:
   - Accessible images (`alt` attributes, `<picture>` responsive art direction).
   - Video and audio embedding with fallback controls.
   - Accessible data tables with `<thead>`, `<tbody>`, `<th>`, and `<caption>`.
4. **[`exercises/`](./exercises/)**:
   - Practice project: Build a semantic, accessible developer portfolio page with a contact form.

---

## 🚀 How to Run & Preview

Open any `.html` file directly in your browser:
```bash
# Option 1: Open in default browser (Linux)
xdg-open 01-html-fundamentals/01-semantic-structure.html

# Option 2: Use VS Code Live Server extension
# Right click on any HTML file -> "Open with Live Server"
```
