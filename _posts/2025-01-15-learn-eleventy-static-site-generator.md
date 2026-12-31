---
layout: base.njk
title: Learning Eleventy - A Static Site Generator
date: 2025-01-15
excerpt: An overview of Eleventy, why it's great for static sites, and how to get started.
tags: [eleventy, static-site, tutorial]
---

If you're looking to build a static website, [Eleventy](https://www.11ty.dev/) is an excellent choice. It's a simpler alternative to more complex static site generators like Jekyll or Hugo, while still being very powerful.

## Why Eleventy?

### Simplicity
Eleventy is designed to be simple to use. You don't need to learn complex templating languages or build systems. Just write your content in Markdown and use templates in your preferred templating language.

### Flexibility
Eleventy works with many templating languages:
- Nunjucks (default)
- Liquid
- Handlebars
- EJS
- And more!

### Performance
It's fast and lightweight, making it perfect for modern web development.

## Getting Started

Here's a simple example of how to get started:

1. Install Eleventy:
   ```bash
   npm install @11ty/eleventy
   ```

2. Create a simple Markdown file:
   ```markdown
   ---
   title: My First Post
   date: 2025-01-15
   ---

   This is my first post!
   ```

3. Run Eleventy:
   ```bash
   npx @11ty/eleventy
   ```

## Features

- Built-in support for collections and pagination
- Data files for managing content
- Layouts and includes for reusable components
- Custom filters and transforms
- Watch mode for development

## Conclusion

Eleventy is a great choice for developers who want a static site generator that's easy to learn but powerful enough for complex projects. It's perfect for personal blogs, documentation sites, and more.

Happy coding!