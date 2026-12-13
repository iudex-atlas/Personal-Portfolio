/* Builds the page from content.js. You normally don't need to edit this file. */
function el(tag, text, cls) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}
function list(items) {
  const ul = el("ul");
  (items || []).forEach(i => ul.append(el("li", i)));
  return ul;
}
function link(label, url) {
  const a = el("a", label);
  a.href = url;
  if (/^https?:/.test(url)) { a.target = "_blank"; a.rel = "noopener"; }
  return a;
}
function entry(title, sub, dates, details) {
  const box = el("article", "", "entry");
  box.append(el("h3", title), el("p", sub, "sub"), el("p", dates, "dates"), list(details));
  return box;
}

document.title = SITE.name;
document.querySelectorAll("[data-text]").forEach(n => n.textContent = SITE[n.dataset.text]);
document.getElementById("year").textContent = new Date().getFullYear();

const resume = document.getElementById("resume");
if (SITE.resumeFile) resume.href = SITE.resumeFile; else resume.hidden = true;

if (SITE.photo) {
  const img = document.getElementById("photo");
  img.src = SITE.photo; img.alt = "Photo of " + SITE.name; img.hidden = false;
}

const render = {
  education: e => entry(e.program, e.school, e.dates, e.details),
  experience: e => entry(e.role, e.place, e.dates, e.details),
  skills: s => {
    const box = el("div", "", "skill");
    box.append(el("h3", s.group), list(s.items));
    return box;
  },
  projects: p => {
    const box = el("article", "", "project");
    if (p.image) {
      const img = el("img"); img.src = p.image; img.alt = "Screenshot of " + p.name;
      box.append(img);
    }
    box.append(el("h3", p.name), el("p", p.status, "dates"), el("p", p.description), el("p", p.tools, "sub"));
    if (p.link) box.append(link("View project", p.link));
    return box;
  },
  certifications: c => {
    const box = el("article", "", "entry");
    box.append(el("h3", c.name), el("p", c.issuer, "sub"), el("p", c.date, "dates"));
    if (c.link) box.append(link("View certificate", c.link));
    return box;
  }
};

const menu = document.getElementById("menu");
Object.keys(render).forEach(id => {
  const section = document.getElementById(id);
  const items = SITE[id] || [];
  if (!items.length) { section.remove(); return; }
  items.forEach(item => section.querySelector(".body").append(render[id](item)));
  const li = el("li");
  li.append(link(id === "certifications" ? "Certificates" : section.querySelector("h2").textContent, "#" + id));
  menu.append(li);
});
const last = el("li"); last.append(link("Contact", "#contact")); menu.append(last);

const c = SITE.contact;
const contactValue = name =>
  c && Object.keys(c).find(key => key.toLowerCase() === name.toLowerCase()) &&
  c[Object.keys(c).find(key => key.toLowerCase() === name.toLowerCase())];

const email = contactValue("email");
const phone = contactValue("phone");
const locationValue = contactValue("location");
const facebook = contactValue("facebook");
const github = contactValue("github");

const rows = [
  email && ["Email", link(email, "mailto:" + email)],
  phone && ["Phone", link(phone, "tel:" + phone.replace(/[^\d+]/g, ""))],
  locationValue && ["Location", el("span", locationValue)],
  facebook && ["Facebook", link("Facebook", facebook)],
  github && ["GitHub", link("GitHub", github)],
  ...(c.links || []).map(l => [l.label || "Online", link(l.label || "Website", l.url)])
].filter(Boolean);
rows.forEach(([label, value]) => {
  const li = el("li");
  li.append(el("span", label, "label"), value);
  document.getElementById("contacts").append(li);
});

// Jump to a section named in the address once the content exists.
if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
