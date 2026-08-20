# 🎨 02. CSS Fundamentals & Modern Layouts

CSS (Cascading Style Sheets) brings visual style, layout structure, responsiveness, and delightful typography to web pages. This module takes learners from core selectors and the Box Model to modern layout systems (Flexbox & CSS Grid) and Responsive Web Design.

---

## 🎯 Learning Objectives

By the end of this module, you will be able to:
1. Master the **CSS Box Model** (Content, Padding, Border, Margin) and why `box-sizing: border-box` is an essential universal reset.
2. Understand selector specificity (`*`, element, `.class`, `#id`, pseudo-classes like `:hover`, `:focus-visible`).
3. Build flexible 1D layouts using **Flexbox** (`justify-content`, `align-items`, `flex-wrap`, `gap`, `flex-grow`).
4. Build robust 2D layouts using **CSS Grid** (`grid-template-columns`, `repeat(auto-fit, minmax(...))`, `grid-template-areas`).
5. Write **Responsive Media Queries** (Mobile-first approach, `min-width`, responsive typography with `rem`/`clamp()`).
6. Master CSS Positioning (`static`, `relative`, `absolute`, `fixed`, `sticky`).

---

## 🧠 Mental Models for Beginners

### 1. The Box Model
Every single element rendered in a web browser is a rectangular box:
```text
┌──────────────────────────────────────────────────┐  Margin (Space outside)
│  ┌────────────────────────────────────────────┐  │
│  │  Border (Visible boundary line)            │  │
│  │  ┌──────────────────────────────────────┐  │  │
│  │  │  Padding (Space inside boundary)     │  │  │
│  │  │  ┌────────────────────────────────┐  │  │  │
│  │  │  │ Content (Text, Image, Icon)    │  │  │  │
│  │  │  └────────────────────────────────┘  │  │  │
│  │  └──────────────────────────────────────┘  │  │
│  └────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────┘
```

### 2. Flexbox vs. CSS Grid
* **Flexbox (1D - One Dimension)**: Designed for arranging items in a **row OR column** (e.g., navbars, button groups, card headers).
* **CSS Grid (2D - Two Dimensions)**: Designed for orchestrating rows **AND** columns simultaneously (e.g., entire page layouts, photo galleries, dashboard widget grids).

---

## 📂 Lessons & Examples in this Module

1. **[`01-box-model-and-selectors/`](./01-box-model-and-selectors/)**:
   - Universal reset `*, *::before, *::after { box-sizing: border-box; }`.
   - Specificity calculation rules and pseudo-classes.
2. **[`02-flexbox-layout/`](./02-flexbox-layout/)**:
   - Centering anything effortlessly (`display: flex; justify-content: center; align-items: center;`).
   - Building responsive navigation bars and sticky footers.
3. **[`03-css-grid/`](./03-css-grid/)**:
   - Modern responsive card grid using `grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))`.
   - Named grid template areas for dashboard layouts.
4. **[`04-responsive-design/`](./04-responsive-design/)**:
   - Mobile-first media queries (`@media (min-width: 768px)`).
   - Fluid sizing with CSS `clamp()`, `rem`, and viewport units.
5. **[`exercises/`](./exercises/)**:
   - Build a responsive SaaS 3-tier pricing card layout.

---

## 🚀 How to Run & Preview

Open any `.html` file inside the lesson folders in your browser:
```bash
xdg-open 02-css-fundamentals/02-flexbox-layout/index.html
```
