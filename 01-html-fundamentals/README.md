# 📄 01. HTML Fundamentals & Semantic Web (Beginner's Guide)

> **💡 What is HTML?**
> HTML stands for **HyperText Markup Language**. It is NOT a programming language (it doesn't have logic, math calculations, or variables). Instead, it is a **Markup Language** — a way to label and organize your text, images, and buttons so the web browser knows what each piece of content represents.

---

## 🔬 1. Anatomy of an HTML Element

Every piece of content on a webpage is wrapped inside an **HTML Element**:

```text
       Opening Tag           Content           Closing Tag
     ┌─────────────┐   ┌─────────────────┐   ┌─────────────┐
     │  <p class="intro"> Welcome to Web Dev! </p>         │
     └──────┬──────┘   └─────────────────┘   └─────────────┘
            │
            ▼
       Attribute: (Gives extra information or styling hooks to the browser)
       name="value"
```

* **Tag Name (`<p>`)**: Tells the browser what kind of element this is (`<p>` for paragraph, `<h1>` for heading, `<button>` for clickable button).
* **Closing Tag (`</p>`)**: Always has a forward slash `/` to tell the browser where the element ends.
* **Attributes (`class="intro"`, `id="hero"`, `href="https://..."`)**: Provide extra instructions or identifiers.
* **Self-Closing / Void Tags**: Some elements do not have text inside them, so they don't need a closing tag (e.g. `<img src="...">`, `<input type="text">`, `<br>`, `<meta>`).

---

## 🏛️ 2. The Skeleton of Every HTML Document

Every web page starts with this standard structure:

```html
<!DOCTYPE html>              <!-- 1. Tells browser to use modern HTML5 standard -->
<html lang="en">             <!-- 2. Root element of page, sets primary language -->
  <head>                     <!-- 3. Invisible settings, SEO, titles, and styles -->
    <meta charset="UTF-8">   <!-- Supports all international characters and emojis -->
    <meta name="viewport" content="width=device-width, initial-scale=1.0"> <!-- Mobile responsiveness -->
    <title>My First Web Page</title>
  </head>
  <body>                     <!-- 4. Everything VISIBLE to the user goes here -->
    <h1>Hello World!</h1>
  </body>
</html>
```

---

## 🏷️ 3. Semantic vs. Non-Semantic HTML

* **Non-Semantic Elements (`<div>`, `<span>`)**: Tell the browser nothing about their content. They are generic containers used for styling.
* **Semantic Elements (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`)**: Clearly describe their meaning to both the browser, search engines (Google SEO), and screen readers for visually impaired users.

```text
❌ BAD (The "Div Soup" Anti-Pattern):
<div>
  <div><h1>My Site</h1></div>
  <div><p>Article text...</p></div>
  <div><p>Copyright 2026</p></div>
</div>

✅ GOOD (Clean Semantic HTML5):
<header>
  <h1>My Site</h1>
</header>
<main>
  <article>
    <p>Article text...</p>
  </article>
</main>
<footer>
  <p>Copyright 2026</p>
</footer>
```

---

## ⚠️ Top 5 Beginner Mistakes in HTML

1. **Forgetting `alt` text on images**: Always provide descriptive `alt="Description"` on `<img>` tags so screen readers can describe the image to visually impaired users.
2. **Skipping `<label>` tags on form inputs**: Inputs without labels cannot be understood by screen readers and reduce clickable tap target size on mobile phones.
3. **Using multiple `<h1>` tags on a single page**: Each page should have exactly **one** `<h1>` representing the main topic, followed by `<h2>` for sections, and `<h3>` for sub-sections.
4. **Using `<br>` tags to create spacing**: Never use `<br><br><br>` for visual space! Use CSS margins and padding instead.
5. **Forgetting the `viewport` meta tag**: Without `<meta name="viewport" content="width=device-width, initial-scale=1.0">`, mobile phones will zoom out your website until the text looks tiny.

---

## 📂 Lessons & Examples in this Module

1. **[`01-semantic-structure.html`](./01-semantic-structure.html)**:
   - Full semantic layout with visual color-coded boundaries and head metadata.
2. **[`02-forms-and-validation.html`](./02-forms-and-validation.html)**:
   - Inputs (`text`, `email`, `password`, `number`, `date`, `radio`, `checkbox`) and native HTML5 validation.
3. **[`03-multimedia-and-tables.html`](./03-multimedia-and-tables.html)**:
   - Responsive `<picture>` elements and accessible data tables.
4. **[`exercises/`](./exercises/)**:
   - Hands-on practice project: Convert an unsemantic developer portfolio into semantic HTML5.
