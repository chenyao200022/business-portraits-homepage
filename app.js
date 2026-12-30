const SVG_NS = "http://www.w3.org/2000/svg";

const iconPaths = {
  brand: ["M3 20h18", "M5 17 9 6l4 9 4-11 3 13", "M8 17v-4m5 4v-3m5 3v-6"],
  music: ["M9 18V5l10-2v13", "M9 9l10-2", "M9 18c0 1.7-1.6 3-3.5 3S2 19.8 2 18.3 3.6 15.5 5.5 15.5 9 16.5 9 18Z", "M19 16c0 1.7-1.6 3-3.5 3S12 17.8 12 16.3s1.6-2.8 3.5-2.8 3.5 1 3.5 2.5Z"],
  external: ["M13 5h6v6", "M19 5 10 14", "M19 14v5H5V5h5"],
  down: ["M12 4v15", "m6 13 6 6 6-6"],
  right: ["M4 12h15", "m13 6 6 6-6 6"],
  heart: ["M20.8 9.1c0 4.4-5.2 8.4-8.8 11-3.6-2.6-8.8-6.6-8.8-11A4.8 4.8 0 0 1 12 6.8a4.8 4.8 0 0 1 8.8 2.3Z"],
  comment: ["M20 11.5a7.5 7.5 0 0 1-7.5 7.5H8l-4 2v-5a7.5 7.5 0 1 1 16-4.5Z"],
  calendar: ["M5 6h14v14H5z", "M8 3v6m8-6v6M5 10h14"],
  mail: ["M3 5h18v14H3z", "m3 7 9 7 9-7"],
  chat: ["M20 11a7 7 0 0 1-7 7H9l-4 2v-4a7 7 0 1 1 15-5Z", "M8 10h7m-7 3h5"],
  copy: ["M8 8h12v12H8z", "M16 8V4H4v12h4"],
  close: ["M6 6l12 12M18 6 6 18"],
};

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined && content !== null) node.textContent = String(content);
  return node;
}

function svgElement(tag, attributes = {}) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, String(value));
  return node;
}

function icon(name) {
  const svg = svgElement("svg", {
    class: "icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    "stroke-width": 1.65, "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true",
  });
  for (const path of iconPaths[name] || []) svg.append(svgElement("path", { d: path }));
  return svg;
}

function orbitGraphic() {
  const svg = svgElement("svg", {
    class: "orbit-graphic", viewBox: "0 0 420 360", fill: "none", "aria-hidden": "true",
  });
  const center = { cx: 210, cy: 180 };
  svg.append(svgElement("ellipse", { ...center, rx: 190, ry: 73, transform: "rotate(-25 210 180)", stroke: "#c39c58", "stroke-opacity": .42, "stroke-width": 1 }));
  svg.append(svgElement("circle", { ...center, r: 160, stroke: "#d9b26a", "stroke-opacity": .23, "stroke-width": 1 }));
  svg.append(svgElement("circle", { ...center, r: 145, stroke: "#d9b26a", "stroke-opacity": .43, "stroke-width": 1 }));
  svg.append(svgElement("circle", { ...center, r: 136, stroke: "#d9b26a", "stroke-opacity": .24, "stroke-width": 1, "stroke-dasharray": "2 5" }));
  for (let i = 0; i < 72; i++) {
    const angle = (i * 5 - 90) * Math.PI / 180;
    const inner = i % 6 === 0 ? 148 : 151;
    const outer = 155;
    svg.append(svgElement("line", {
      x1: 210 + Math.cos(angle) * inner, y1: 180 + Math.sin(angle) * inner,
      x2: 210 + Math.cos(angle) * outer, y2: 180 + Math.sin(angle) * outer,
      stroke: "#e2ba70", "stroke-opacity": i % 6 === 0 ? .7 : .34, "stroke-width": 1,
    }));
  }
  for (const [cx, cy, r] of [[210, 20, 2.5], [370, 180, 2.5], [210, 340, 2.5], [50, 180, 2.5], [65, 244, 3], [359, 114, 3]]) {
    svg.append(svgElement("circle", { cx, cy, r, fill: "#efce89" }));
  }
  svg.append(svgElement("path", { d: "M22 180h17m342 0h17M210 3v10m0 334v10", stroke: "#d6ae67", "stroke-opacity": .5 }));
  return svg;
}

function webLink(label, url, className, iconName) {
  if (!url) return null;
  let parsed;
  try { parsed = new URL(url); } catch { return null; }
  if (!["https:", "http:"].includes(parsed.protocol)) return null;
  const link = element("a", className);
  link.href = parsed.href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.append(element("span", "", label));
  if (iconName) link.append(icon(iconName));
  return link;
}

function image(src, alt, className) {
  const img = element("img", className);
  if (src) img.src = src;
  img.alt = alt || "";
  return img;
}

function renderHeader(profile) {
  const inner = element("div", "header-inner");
  const brand = element("a", "brand");
  brand.href = "#home";
  const mark = element("span", "brand-mark");
  mark.append(icon("brand"));
  const name = element("span", "brand-text");
  name.append(element("span", "brand-name", profile.nickname), element("span", "brand-subtitle", "BUSINESS PORTRAITS"));
  brand.append(mark, name);
  const nav = element("nav", "site-nav");
  nav.setAttribute("aria-label", "页面导航");
  for (const [label, id] of [["主页", "home"], ["作品", "works"], ["联系", "contact"]]) {
    const link = element("a", "nav-link", label);
    link.href = `#${id}`;
    if (id === "home") link.setAttribute("aria-current", "location");
    nav.append(link);
  }
  inner.append(brand, nav);
  document.querySelector("#site-header").replaceChildren(inner);
}

function renderHero(profile) {
  const hero = element("section", "hero");
  hero.id = "home";
  const copy = element("div", "hero-copy");
  copy.append(element("div", "eyebrow", "个人主页 / PROFILE"));
  copy.append(element("h1", "", profile.nickname));
  copy.append(element("p", "hero-bio", profile.bio));
  if (profile.douyinId) {
    const id = element("div", "profile-id");
    id.append(icon("music"), element("span", "", `抖音号 ${profile.douyinId}`));
    copy.append(id);
  }
  const actions = element("div", "hero-actions");
  const douyin = webLink("访问抖音主页", profile.douyinUrl, "button button-gold", "external");
  if (douyin) actions.append(douyin);
  const works = element("a", "button button-outline");
  works.href = "#works";
  works.append(element("span", "", "浏览作品"), icon("down"));
  actions.append(works);
  copy.append(actions);
  const art = element("div", "hero-art");
  const frame = element("div", "avatar-frame");
  frame.append(image(profile.avatar, `${profile.nickname}的头像`));
  art.append(orbitGraphic(), frame);
  hero.append(copy, art);
  return hero;
}

function sectionHeading(kicker, title, count) {
  const heading = element("div", "section-heading");
  const text = element("div");
  text.append(element("div", "section-kicker", kicker), element("h2", "", title));
  heading.append(text);
  if (count !== undefined) heading.append(element("span", "section-count", count));
  return heading;
}

function formattedDate(value) {
  return String(value || "").replace(/^(\d{4})-(\d{2})-(\d{2})/, "$1.$2.$3");
}

function workStats(work) {
  const stats = element("div", "work-stats");
  for (const [type, label, value] of [["heart", "点赞", work.likes], ["comment", "评论", work.comments]]) {
    if (value === undefined || value === null) continue;
    const stat = element("span", "stat");
    stat.setAttribute("aria-label", `${label} ${value}`);
    stat.title = label;
    stat.append(icon(type), element("span", "", value));
    stats.append(stat);
  }
  if (work.date) {
    const stat = element("span", "stat");
    const time = element("time", "", formattedDate(work.date));
    const iso = String(work.date).replace(" ", "T");
    if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(iso)) time.dateTime = iso;
    stat.append(icon("calendar"), time);
    stats.append(stat);
  }
  return stats;
}

function tagList(tags) {
  const list = element("div", "tags");
  for (const tag of Array.isArray(tags) ? tags : []) list.append(element("span", "tag", tag));
  return list;
}

function workExcerpt(work) {
  const lines = String(work.description || "").split(/\r?\n/).filter(Boolean);
  if (lines.length > 1 && (lines[0] === work.title || lines[0].replace(/[。.!！]$/, "") === work.title)) lines.shift();
  return lines.join(" ");
}

function renderWork(work) {
  const card = element("article", "work-card");
  const art = element("div", "work-art");
  art.append(image(work.cover, `${work.title}的封面`, "work-cover"));
  const body = element("div", "work-body");
  const kicker = element("div", "work-kicker", `作品档案 / ${work.id || ""}`);
  if (work.pinned) kicker.append(element("span", "tag", "置顶"));
  body.append(kicker, element("h3", "work-title", work.title));
  const excerpt = workExcerpt(work);
  if (excerpt) body.append(element("p", "work-description", excerpt));
  const tags = tagList(work.tags);
  if (tags.childElementCount) body.append(tags);
  const bottom = element("div", "work-bottom");
  const button = element("button", "detail-button");
  button.type = "button";
  button.setAttribute("aria-label", `查看作品详情：${work.title}`);
  button.setAttribute("aria-haspopup", "dialog");
  button.append(element("span", "", "查看详情"), icon("right"));
  button.addEventListener("click", () => openWork(work));
  bottom.append(workStats(work), button);
  body.append(bottom);
  card.append(art, body);
  return card;
}

function renderWorks(works) {
  const section = element("section", "content-section");
  section.id = "works";
  section.append(sectionHeading("01 / WORKS", "作品集", `共 ${works.length} 部作品`));
  const grid = element("div", "works-grid");
  const ordered = [...works].sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));
  for (const work of ordered) grid.append(renderWork(work));
  if (works.length) section.append(grid);
  else section.append(element("div", "empty-works", "暂无作品"));
  return section;
}

function openWork(work) {
  const dialog = document.querySelector("#work-dialog");
  const layout = element("div", "dialog-layout");
  const art = element("div", "dialog-art");
  art.append(image(work.cover, `${work.title}的封面`));
  const content = element("div", "dialog-content");
  const close = element("button", "dialog-close");
  close.type = "button";
  close.setAttribute("aria-label", "关闭详情");
  close.append(icon("close"));
  close.addEventListener("click", () => dialog.close());
  const title = element("h2", "", work.title);
  title.id = "dialog-title";
  content.append(element("div", "work-kicker", `作品档案 / ${work.id || ""}`), title);
  if (work.description) content.append(element("p", "dialog-description", work.description));
  const tags = tagList(work.tags);
  if (tags.childElementCount) content.append(tags);
  content.append(workStats(work));
  const link = webLink("前往抖音观看", work.videoUrl, "button button-gold", "external");
  if (link) content.append(link);
  layout.append(art, content, close);
  dialog.replaceChildren(layout);
  dialog.showModal();
  close.focus();
}

let toastTimer;
function notify(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2200);
}

async function copyValue(value) {
  try {
    if (!navigator.clipboard) throw new Error("Clipboard unavailable");
    await navigator.clipboard.writeText(value);
  } catch {
    const field = element("textarea");
    field.value = value;
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.append(field);
    field.select();
    let copied = false;
    try { copied = document.execCommand("copy"); } catch { /* Clipboard access may be unavailable. */ }
    finally { field.remove(); }
    if (!copied) { notify("复制失败，请手动复制"); return; }
  }
  notify("已复制到剪贴板");
}

function contactItem(iconName, label, value, email = false) {
  const item = element("div", "contact-item");
  const symbol = element("span", "contact-icon");
  symbol.append(icon(iconName));
  const text = element("div", "contact-text");
  text.append(element("span", "contact-label", label));
  const valueNode = element(email ? "a" : "span", "contact-value", value);
  if (email) valueNode.href = `mailto:${value}`;
  text.append(valueNode);
  item.append(symbol, text);
  if (!email) {
    const copy = element("button", "copy-button");
    copy.type = "button";
    copy.setAttribute("aria-label", `复制${label}`);
    copy.append(icon("copy"), element("span", "", "复制"));
    copy.addEventListener("click", () => copyValue(String(value)));
    item.append(copy);
  }
  return item;
}

function renderContact(profile) {
  const section = element("section", "content-section");
  section.id = "contact";
  section.append(sectionHeading("02 / CONTACT", "保持联系"));
  const grid = element("div", "contact-grid");
  if (profile.email) grid.append(contactItem("mail", "邮箱", profile.email, true));
  for (const social of Array.isArray(profile.socials) ? profile.socials : []) {
    if (social.name && social.value) grid.append(contactItem("chat", social.name, social.value));
  }
  section.append(grid);
  return section;
}

let preferredSection = ["home", "works", "contact"].includes(location.hash.slice(1)) ? location.hash.slice(1) : "";

function updateNavigation() {
  const links = [...document.querySelectorAll(".nav-link")];
  const threshold = document.querySelector(".site-header").offsetHeight + 90;
  let current = "home";
  for (const id of ["home", "works", "contact"]) {
    const section = document.getElementById(id);
    if (section && section.getBoundingClientRect().top <= threshold) current = id;
  }
  if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = "contact";
  if (preferredSection) current = preferredSection;
  for (const link of links) {
    if (link.hash === `#${current}`) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

function renderPage(data) {
  if (!data || !data.profile || !Array.isArray(data.works)) throw new Error("Invalid data structure");
  const profile = data.profile;
  document.title = `${profile.nickname} · 个人主页`;
  renderHeader(profile);
  const page = document.querySelector("#page-content");
  page.replaceChildren(renderHero(profile), renderWorks(data.works), renderContact(profile));
  page.hidden = false;
  document.querySelector("#load-state").hidden = true;
  const footer = document.querySelector("#site-footer");
  const inner = element("div", "footer-inner");
  inner.append(element("span", "footer-brand", `© ${new Date().getFullYear()} ${profile.nickname}`), element("span", "", "个人主页"));
  footer.replaceChildren(inner);
  footer.hidden = false;
  updateNavigation();
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

async function loadPage() {
  const state = document.querySelector("#load-state");
  state.textContent = "正在加载主页…";
  try {
    const response = await fetch("data.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    renderPage(await response.json());
  } catch (error) {
    state.replaceChildren(element("div", "", location.protocol === "file:"
      ? "请通过 start-preview.bat 打开主页，以便读取 data.json。"
      : "主页数据加载失败，请检查 data.json 后重试。"));
    const retry = element("button", "button button-outline", "重新加载");
    retry.type = "button";
    retry.addEventListener("click", loadPage);
    state.append(retry);
    console.error(error);
  }
}

document.querySelector("#work-dialog").addEventListener("click", event => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
document.addEventListener("click", event => {
  const link = event.target.closest('a[href^="#"]');
  const id = link?.hash.slice(1);
  if (["home", "works", "contact"].includes(id)) {
    preferredSection = id;
    updateNavigation();
  }
});
window.addEventListener("hashchange", () => {
  const id = location.hash.slice(1);
  preferredSection = ["home", "works", "contact"].includes(id) ? id : "";
  updateNavigation();
});
function resumeScrollNavigation() { preferredSection = ""; }
window.addEventListener("wheel", resumeScrollNavigation, { passive: true });
window.addEventListener("touchstart", resumeScrollNavigation, { passive: true });
window.addEventListener("pointerdown", resumeScrollNavigation, { passive: true });
window.addEventListener("keydown", event => {
  if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) resumeScrollNavigation();
});
let scrollFrame = 0;
window.addEventListener("scroll", () => {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(() => { updateNavigation(); scrollFrame = 0; });
}, { passive: true });
window.addEventListener("resize", updateNavigation);
loadPage();
