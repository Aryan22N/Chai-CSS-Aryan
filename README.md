# ☕ Chai CSS Aryan

A **mini utility-first CSS engine** inspired by Tailwind CSS — built from scratch using JavaScript.

It scans your HTML, detects utility classes, and dynamically generates CSS at runtime.

---

## 🚀 Features

- ⚡ Utility-first CSS approach
- 🧠 Runtime CSS generation
- 🎯 Simple and beginner-friendly
- 📦 Lightweight (no build step required)
- 🔥 Inspired by Tailwind CSS

---

## 📦 Installation

```bash
npm install chai-css-aryan
```

---

## 🧑‍💻 Usage

### ✅ Method 1: Using ES Modules

```html
<script type="module">
  import chaiCSS from "chai-css-aryan";
  chaiCSS();
</script>
```

---

### ✅ Method 2: Local Development (your current setup)

```html
<script type="module">
  import chaiCSS from "../../chai-css/index.js";
  chaiCSS();
</script>
```

---

## 🧾 Example

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Chai CSS Example</title>
  </head>

  <body>
    <h1 class="chai-p-20 chai-f-30 chai-bg-green">Hello Aryan 🚀</h1>

    <p class="chai-p-10 chai-f-16 chai-bg-yellow">
      Lorem ipsum dolor sit amet consectetur adipisicing elit.
    </p>

    <script type="module">
      import chaiCSS from "chai-css-aryan";
      chaiCSS();
    </script>
  </body>
</html>
```

---

## ⚙️ Available Utilities

| Class         | Description            | Example Output             |
| ------------- | ---------------------- | -------------------------- |
| chai-p-{n}    | Padding                | `padding: npx;`            |
| chai-m-{n}    | Margin                 | `margin: npx;`             |
| chai-b-{n}    | Border                 | `border: npx solid black;` |
| chai-f-{n}    | Font size              | `font-size: npx;`          |
| chai-bg-{val} | Background color/value | `background: val;`         |

---

## 🧠 How It Works

1. Scans all elements in the DOM
2. Extracts class names
3. Matches them with utility functions
4. Generates CSS dynamically
5. Injects styles into a `<style>` tag

---

## ⚠️ Limitations

- Runs at **runtime (browser)**, not build-time
- May impact performance on large DOM trees
- Limited utility classes (can be extended)

---

## 🔮 Future Improvements

- ✅ More utility classes
- 🚀 CLI tool (`npx chai-css build`)
- 📁 Config file support
- ⚡ Build-time optimization (like Tailwind)
- 🎨 Theme system

---

## 🤝 Contributing

Contributions are welcome!
Feel free to open issues or submit pull requests.

---

## 👨‍💻 Author

**Aryan Nandanwar**

- 💻 B.Tech CSE Student
- 🚀 Building in public
- 🔥 Passionate about web development & AI

---

## ⭐ Support

If you like this project:

👉 Give it a star on GitHub
👉 Share it on LinkedIn
👉 Build something awesome with it

---
