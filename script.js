(() => {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const $ = (id) => document.getElementById(id);
  const icons = {
    telegram: '<path d="M21.4 3.6 18 20.1c-.2 1-1 1.2-1.8.7l-5.1-3.8-2.5 2.5c-.3.3-.5.5-1 .5l.4-5.2L17.5 6c.4-.4-.1-.6-.6-.3L5.2 13.1.2 11.5c-1-.3-1-1 .2-1.5L20 2.4c.9-.4 1.7.2 1.4 1.2Z" fill="currentColor" transform="translate(1 0) scale(.95)"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.5" cy="6.5" r="1.1" fill="currentColor"/>',
    youtube: '<path d="M21.5 7.1a3 3 0 0 0-2.1-2.2c-1.8-.5-12.9-.5-14.7 0a3 3 0 0 0-2.1 2.2 25 25 0 0 0 0 9.8 3 3 0 0 0 2.1 2.2c1.8.5 12.9.5 14.7 0a3 3 0 0 0 2.1-2.2 25 25 0 0 0 0-9.8Z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m10 8.5 6 3.5-6 3.5Z" fill="currentColor"/>',
    vk: '<path d="M12.9 18.4C5.6 18.4 1.4 13.4 1.2 5.1h3.7c.2 6.1 2.9 8.7 5 9.2V5.1h3.5v5.3c2.1-.2 4.3-2.6 5-5.3H22c-.6 3.3-3 5.7-4.6 6.7 1.6.8 4.4 3 5.4 6.6h-4c-.8-2.5-2.8-4.5-5.4-4.8v4.8Z" fill="currentColor"/>',
    tiktok: '<path d="M14.5 3h3.2c.3 2.2 1.5 3.6 3.8 4v3.2a9.1 9.1 0 0 1-3.9-1.3v6.7a6.1 6.1 0 1 1-6.9-6V13a2.8 2.8 0 1 0 3.8 2.6Z" fill="currentColor"/>',
    x: '<path d="m4 3 16 18h-4L0 3h4Zm-1 18L20 3h2L5 21H3Z" fill="currentColor" transform="translate(1)"/>',
    twitch: '<path d="M4 3h18v12l-5 5h-5l-4 3v-3H3V7Zm2 2v12h4v3l3-3h4l3-3V5Z" fill="currentColor"/><path d="M11 7v6m5-6v6" stroke="currentColor" stroke-width="2"/>',
    discord: '<path d="M7 5a15 15 0 0 0-3 1 20 20 0 0 0-2 12 16 16 0 0 0 5 2l1-2m8 0 1 2a16 16 0 0 0 5-2 20 20 0 0 0-2-12 15 15 0 0 0-3-1l-1 2a14 14 0 0 0-8 0Zm1 12a14 14 0 0 0 8 0" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><ellipse cx="8" cy="12" rx="1.5" ry="2" fill="currentColor"/><ellipse cx="16" cy="12" rx="1.5" ry="2" fill="currentColor"/>',
    globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="4"/><path d="m4 7 8 6 8-6"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
  };
  const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.globe}</svg>`;
  const setText = (id, value) => { if (typeof value === "string") $(id).textContent = value; };
  const safeHref = (value) => {
    if (typeof value !== "string" || !value.trim()) return "";
    try {
      const url = new URL(value.trim());
      return ["https:", "http:", "mailto:", "tel:"].includes(url.protocol) ? url.href : "";
    } catch { return ""; }
  };

  let toastTimer;
  function showToast(message) {
    clearTimeout(toastTimer);
    const toast = $("toast");
    toast.textContent = message;
    toast.classList.add("visible");
    toastTimer = setTimeout(() => toast.classList.remove("visible"), 3600);
  }

  const name = config.name || "Dorofeev";
  const title = $("profile-name");
  title.replaceChildren(document.createTextNode(name));
  const dot = document.createElement("span");
  dot.className = "name-dot";
  dot.textContent = ".";
  title.append(dot);
  setText("profile-handle", config.handle);
  setText("profile-bio", config.bio);
  setText("intro-copy", config.intro);
  setText("avatar-letter", config.initials || name.charAt(0));
  setText("footer-name", `© ${new Date().getFullYear()} ${name}`);
  document.title = `${name} – все ссылки`;
  document.querySelector('meta[property="og:title"]').content = document.title;
  document.querySelector('meta[name="description"]').content = `${name} – мои соцсети, контент и способы связаться. Всё важное в одном месте.`;
  document.querySelector(".wordmark").setAttribute("aria-label", `К профилю ${name}`);
  document.querySelector(".cover-topline span").textContent = name.toUpperCase();
  if (config.accent && CSS.supports("color", config.accent)) document.documentElement.style.setProperty("--accent", config.accent);

  if (config.avatar) {
    const img = new Image();
    img.alt = "";
    img.onload = () => {
      const avatar = $("avatar");
      avatar.classList.add("has-photo");
      avatar.replaceChildren(img);
    };
    img.src = config.avatar;
  }
  if (config.cover) {
    const img = $("custom-cover");
    img.onload = () => { img.hidden = false; };
    img.src = config.cover;
  }

  for (const link of config.links || []) {
    const href = safeHref(link.url);
    const card = document.createElement(href ? "a" : "button");
    card.className = `link-card${link.featured ? " featured" : ""}`;
    if (href) {
      card.href = href;
      if (/^https?:/.test(href)) { card.target = "_blank"; card.rel = "noopener noreferrer"; }
    } else {
      card.type = "button";
      card.addEventListener("click", () => showToast(`${link.title || "Эта ссылка"} – ссылка скоро появится.`));
    }
    const iconWrap = document.createElement("span");
    iconWrap.className = "link-icon";
    iconWrap.innerHTML = icon(link.icon);
    const text = document.createElement("span");
    text.className = "link-text";
    for (const [className, value] of [["link-label", link.label], ["link-title", link.title], ["link-description", link.description]]) {
      if (!value) continue;
      const span = document.createElement("span");
      span.className = className;
      span.textContent = value;
      text.append(span);
    }
    card.append(iconWrap, text);
    if (link.featured) {
      const decoration = document.createElement("span");
      decoration.className = "featured-decoration";
      decoration.setAttribute("aria-hidden", "true");
      decoration.innerHTML = icon(link.icon);
      card.append(decoration);
    }
    $("profile-links").append(card);
  }

  const contact = config.contact || {};
  setText("contact-heading", contact.title);
  setText("contact-description", contact.description);
  setText("contact-label", contact.label);
  const contactHref = safeHref(contact.url);
  if (contactHref) {
    const anchor = document.createElement("a");
    anchor.className = "contact-button";
    anchor.id = "contact-button";
    anchor.href = contactHref;
    if (/^https?:/.test(contactHref)) { anchor.target = "_blank"; anchor.rel = "noopener noreferrer"; }
    anchor.append(...$("contact-button").childNodes);
    $("contact-button").replaceWith(anchor);
  } else {
    $("contact-button").addEventListener("click", () => showToast("Контакт для связи скоро появится."));
  }

  const dialog = $("share-dialog");
  const localFile = location.protocol === "file:";
  document.querySelector(".share-button").addEventListener("click", () => {
    if (localFile) {
      showToast("Поделиться ссылкой можно после размещения сайта в интернете.");
      return;
    }
    $("share-url").value = `${location.origin}${location.pathname}`;
    dialog.showModal();
  });
  $("close-share").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => { if (event.target === dialog) { const box = dialog.getBoundingClientRect(); if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close(); } });
  $("share-url").addEventListener("click", (event) => event.target.select());
  $("copy-link").addEventListener("click", async () => {
    const input = $("share-url");
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(input.value);
      else { input.focus(); input.select(); if (!document.execCommand("copy")) throw new Error("copy"); }
      dialog.close();
      showToast("Ссылка скопирована. Можно делиться!");
    } catch {
      input.focus(); input.select();
      showToast("Нажми Ctrl+C или удерживай выделенную ссылку, чтобы скопировать.");
    }
  });
})();
