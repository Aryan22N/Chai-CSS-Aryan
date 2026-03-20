function chaiCSS() {
  // Create style tag
  let styleTag = document.getElementById("chai-css");

  if (!styleTag) {
    styleTag = document.createElement("style");
    styleTag.id = "chai-css";
    document.head.appendChild(styleTag);
  }

  const utilities = {
    "chai-b": (v) => `border:${v}px solid black;`,
    "chai-p": (v) => `padding:${v}px;`,
    "chai-m": (v) => `margin:${v}px;`,
    "chai-f": (v) => `font-size:${v}px;`,
    "chai-bg": (v) => `background:${v};`,
  };

  const used = new Set();
  let css = "";

  document.querySelectorAll("*").forEach((el) => {
    el.classList.forEach((cls) => {
      if (used.has(cls)) return;

      const parts = cls.split("-");
      const key = parts.slice(0, 2).join("-");
      const value = parts[2];

      if (utilities[key]) {
        css += `.${cls}{${utilities[key](value)}}`;
        used.add(cls);
      }
    });
  });

  styleTag.textContent = css;
}

// Auto run
if (typeof window !== "undefined") {
  window.addEventListener("DOMContentLoaded", chaiCSS);
}

// Export for npm
export default chaiCSS;
