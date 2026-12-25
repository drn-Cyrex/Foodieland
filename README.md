# 🍳 Foodieland

**Foodieland** is a responsive recipe and food content website built with **React, Minista and SCSS**.

The project started as a frontend implementation of an existing food website design and was later expanded into a complete **UI/UX redesign**. The redesign focuses on creating a stronger visual identity, clearer content hierarchy, improved responsive layouts, and a more editorial approach to presenting recipes and culinary content.

🌐 **Live Demo:** https://drn-cyrex.github.io/Foodieland/

---

## ✨ About the Project

Foodieland is designed as a modern culinary platform where users can explore recipes, discover food-related content, read blog posts, and get in touch through a contact page.

The project combines frontend development with visual design work. Existing pages were not simply reproduced — several parts of the interface were redesigned to create a more distinctive and cohesive experience.

The main design goals were:

- creating a stronger visual identity
- improving typography and content hierarchy
- creating clearer and more balanced layouts
- improving responsive behavior across screen sizes
- giving imagery a more important role in the interface
- creating a more editorial presentation for blog content
- maintaining a consistent design language across different pages

The **Design** section of the website presents the original interfaces alongside their redesigned versions.

---

## 🎨 Design & Redesign

A significant part of the project was dedicated to redesigning the original Foodieland interface.

The redesign explores different visual approaches depending on the type of content while maintaining a consistent overall system.

### Main design principles

- **Visual hierarchy** — important content is given stronger emphasis through typography, spacing and composition.
- **Editorial layouts** — especially for the blog, where content is presented more like a culinary magazine.
- **Typography** — different typefaces and weights are used to establish hierarchy and personality.
- **Imagery** — food photography is treated as an essential part of the visual experience rather than simple decoration.
- **Responsive composition** — layouts adapt to different screen sizes while preserving the intended visual hierarchy.
- **Consistency** — colors, spacing, typography and components follow a shared visual language throughout the project.

The project includes redesigns of:

- Home Page
- Recipe Details Page
- Blog List Page
- Blog Post Page
- Contact Page

---

## 🖥️ Pages

### Home

The main landing page introduces the platform and provides access to popular recipes, categories, chef content, Instagram content and additional recipe collections.

### Recipe Details

A dedicated recipe page with structured information about ingredients, instructions and recipe-related content.

### Blog

The blog consists of:

- Blog List Page
- Blog Post Page

The blog redesign moves away from the original dark visual style and uses a lighter editorial direction inspired by modern culinary magazines.

### Contact

A dedicated contact page with a structured contact form and custom form field styling.

---

## 🛠️ Tech Stack

### Frontend

- **React**
- **Minista**
- **JavaScript (ES Modules)**
- **SCSS**

### Styling & UI

- **PostCSS**
- **Autoprefixer**
- **postcss-pxtorem**
- CSS custom properties
- Responsive layouts
- CSS Grid
- Flexbox
- CSS pseudo-classes

### Libraries

- **Swiper** — interactive hero slider
- **IMask** — input masking
- **clsx**
- **classnames**

---

## 📱 Responsive Design

The website is designed to work across a wide range of screen sizes.

The responsive system covers:

- mobile devices
- tablets
- laptops
- desktop screens
- large desktop displays

The layout uses CSS Grid, Flexbox and custom responsive utilities to adapt spacing, typography, images and component layouts depending on the viewport.

---

## 🧩 Project Structure

```text
Foodieland/
│
├── public/
│   └── ...
│
├── src/
│   ├── assets/
│   │   ├── images/
│   │   ├── fonts/
│   │   └── ...
│   │
│   ├── components/
│   │   ├── RecipeCard/
│   │   ├── BlogCard/
│   │   └── ...
│   │
│   ├── data/
│   │   └── ...
│   │
│   ├── layouts/
│   │   ├── Header/
│   │   ├── Footer/
│   │
│   ├── pages/
│   │   ├── Home/
│   │   ├── Recipes/
│   │   ├── Blog/
│   │   ├── Contact/
│   │   └── ...
│   │
│   └── styles/
│       ├── base/
│       ├── components/
│       ├── functions/
│       ├── breakpoints/
│       └── ...
│
├── jsconfig.json
├── minista.config.js
├── package.json
├── postcss.config.js
└── README.md
```

---

## ⚙️ Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/drn-Cyrex/Foodieland.git

cd Foodieland

npm install
```

---

## 🚀 Available Scripts

| Command | Description |
| --- | --- |
| `npm start` | Starts the Minista development server |
| `npm run build` | Builds the production version |
| `npm run preview` | Previews the production build locally |

---

## 🌐 Deployment

The project is deployed using **GitHub Pages**.

The production build uses a repository-specific base path so that assets and routes work correctly when the application is served from GitHub Pages.

### Live website

https://drn-cyrex.github.io/Foodieland/

---

## 📐 Development Approach

The project was developed with a focus on reusable components and maintainable styling.

Instead of creating every page as an isolated implementation, common interface elements were extracted into reusable components and shared styles.

The SCSS architecture is organized around:

- reusable variables
- responsive breakpoints
- utility functions
- component-level styles
- layout styles
- shared typography and spacing

This makes it easier to maintain consistent behavior across the website and extend the project with new pages or components.

---

## 🔍 What I Practiced

This project allowed me to work with several areas of modern frontend development:

- building responsive interfaces from design references
- translating visual designs into reusable React components
- developing multi-page websites with Minista
- creating responsive CSS Grid and Flexbox layouts
- structuring a scalable SCSS architecture
- working with dynamic recipe and blog content
- implementing forms and native browser validation
- working with responsive images and media
- creating interactive sliders with Swiper
- implementing GitHub Pages deployment
- redesigning existing interfaces while preserving their functionality

---

## 🎯 Project Goals

The main goal was not only to reproduce an existing design, but to develop a complete frontend project and use it as an opportunity to experiment with **UI/UX, responsive design and visual systems**.

Foodieland combines implementation and redesign into one project:

> **Build the interface, understand the design, then improve it.**

---

## 📄 License

This project is intended primarily as a personal portfolio and learning project.

---