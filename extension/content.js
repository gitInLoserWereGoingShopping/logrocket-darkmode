(() => {
  const STORAGE_KEY = "lr-theme";
  const root = document.documentElement;

  const prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  const applyTheme = (theme) => {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
      root.classList.add("dark-mode");
    } else {
      root.removeAttribute("data-theme");
      root.classList.remove("dark-mode");
    }
  };

  const applyCodeOverrides = (isDark) => {
    const elements = document.querySelectorAll("pre, pre code, code");

    elements.forEach((el) => {
      const isPre = el.tagName === "PRE";
      const isInlineCode = el.tagName === "CODE" && !el.closest("pre");
      const isPreCode = el.tagName === "CODE" && el.closest("pre");

      if (isDark) {
        if (isPre) {
          el.style.setProperty("background", "transparent", "important");
          el.style.setProperty("box-shadow", "none", "important");
          el.style.setProperty("border-color", "transparent", "important");
          el.style.setProperty("color", "var(--dm-code-text)", "important");
        }

        if (isPreCode) {
          el.style.setProperty("background", "transparent", "important");
          el.style.setProperty("color", "var(--dm-code-text)", "important");
          el.style.setProperty(
            "text-shadow",
            "0 0 8px rgba(183, 101, 255, 0.18)",
            "important",
          );
        }

        if (isInlineCode) {
          el.style.setProperty("background", "transparent", "important");
          el.style.setProperty("color", "var(--dm-accent-teal)", "important");
          el.style.setProperty(
            "text-shadow",
            "0 0 6px rgba(77, 255, 227, 0.45), 0 0 16px rgba(183, 101, 255, 0.2)",
            "important",
          );
          el.style.setProperty(
            "border-color",
            "rgba(77, 255, 227, 0.35)",
            "important",
          );
        }
      } else {
        el.style.removeProperty("background");
        el.style.removeProperty("box-shadow");
        el.style.removeProperty("border-color");
        el.style.removeProperty("color");
        el.style.removeProperty("text-shadow");
      }
    });
  };

  const mountToggle = () => {
    if (document.querySelector(".lr-theme-toggle")) return;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "lr-theme-toggle";
    button.setAttribute("aria-label", "Switch to dark mode");
    button.setAttribute("aria-pressed", "false");

    button.innerHTML = `
      <svg class="icon icon--sun" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4" fill="currentColor" />
        <g stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <line x1="12" y1="1" x2="12" y2="4" />
          <line x1="12" y1="20" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="6.34" y2="6.34" />
          <line x1="17.66" y1="17.66" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="4" y2="12" />
          <line x1="20" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="6.34" y2="17.66" />
          <line x1="17.66" y1="6.34" x2="19.78" y2="4.22" />
        </g>
      </svg>
      <svg class="icon icon--moon" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M21 14.5A8.5 8.5 0 0 1 9.5 3a7 7 0 1 0 11.5 11.5Z"
        />
      </svg>
    `;

    const updateButtonState = (isDark) => {
      button.setAttribute("aria-pressed", String(isDark));
      button.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode",
      );
    };

    const currentTheme =
      localStorage.getItem(STORAGE_KEY) || (prefersDark ? "dark" : "light");
    applyTheme(currentTheme);
    updateButtonState(currentTheme === "dark");
    applyCodeOverrides(currentTheme === "dark");

    const observer = new MutationObserver(() => {
      const isDark =
        root.getAttribute("data-theme") === "dark" ||
        root.classList.contains("dark-mode");
      applyCodeOverrides(isDark);
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    button.addEventListener("click", () => {
      const isDark =
        root.getAttribute("data-theme") === "dark" ||
        root.classList.contains("dark-mode");
      const nextTheme = isDark ? "light" : "dark";

      applyTheme(nextTheme);
      localStorage.setItem(STORAGE_KEY, nextTheme);
      updateButtonState(nextTheme === "dark");
      applyCodeOverrides(nextTheme === "dark");

      button.classList.remove("is-animating");
      void button.offsetWidth;
      button.classList.add("is-animating");
    });

    document.body.appendChild(button);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountToggle);
  } else {
    mountToggle();
  }
})();
