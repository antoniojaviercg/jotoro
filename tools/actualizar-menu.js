/* Copies the menu from js/content.js into menu.html as plain HTML,
   so Google can read every dish and price without running JavaScript.
   Run it after changing the menu in content.js:   node tools/actualizar-menu.js
   Visitors always see content.js (site.js redraws the menu); this only refreshes what Google reads. */
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
global.window = {};
new Function("window", fs.readFileSync(path.join(root, "js/content.js"), "utf8"))(global.window);
const D = window.JOTORO, IMG = "assets/img/";

/* Same markup as section() in js/site.js, so the page looks identical */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const slug = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const money = n => n == null ? "" : "$" + (Number.isInteger(n) ? n : n.toFixed(2));
const body = i => `<span class="row"><span>${esc(i.name)}</span><span class="price">${money(i.price)}</span></span>${i.desc ? `<span class="desc">${esc(i.desc)}</span>` : ""}${i.fav ? '<span class="fav">JoToro favorite</span>' : ""}`;
const section = s => {
  let h = `<section class="msec" id="${slug(s.name)}"><h2>${esc(s.name)}</h2>${s.note ? `<p class="note">${esc(s.note)}</p>` : ""}`;
  if (s.rows) return h + `<table class="pours"><thead><tr><th scope="col"><span class="vh">Name</span></th>${s.columns.map(c => `<th scope="col">${c}</th>`).join("")}</tr></thead><tbody>${s.rows.map(r => `<tr><th scope="row">${esc(r[0])}</th><td>${money(r[1])}</td><td>${money(r[2])}</td></tr>`).join("")}</tbody></table></section>`;
  if (s.groups) return h + `<div class="lists">${s.groups.map(g => `<div><h3>${esc(g.name)}</h3><ul>${g.items.map(i => `<li class="row"><span>${esc(i[0])}</span><span class="price">${money(i[1])}</span></li>`).join("")}</ul></div>`).join("")}</div></section>`;
  const pics = s.items.filter(i => i.photo), rest = s.items.filter(i => !i.photo);
  const cards = pics.map(i => `<button class="dish-card" id="${slug(i.name)}" data-n="${esc(i.name)}" aria-haspopup="dialog"><span class="ph"><img src="${IMG + i.photo}" alt="" loading="lazy"></span><span>${body(i)}</span></button>`);
  if (cards.length) h += `<div class="cards${cards.length === 1 ? " one" : ""}">${cards.join("")}</div>`;
  if (rest.length) h += `<ul class="items">${rest.map(i => `<li id="${slug(i.name)}">${body(i)}</li>`).join("")}</ul>`;
  return h + "</section>";
};

const html = "\n" + D.menu.map(t => t.sections.map(section).join("\n")).join("\n") + "\n";
const file = path.join(root, "menu.html");
let page = fs.readFileSync(file, "utf8");
const A = "<!-- MENU:START -->", B = "<!-- MENU:END -->";
if (!page.includes(A)) page = page.replace('<div class="wrap" id="menu" role="tabpanel" aria-label="Menu"></div>', `<div class="wrap" id="menu" role="tabpanel" aria-label="Menu">${A}${B}</div>`);
if (!page.includes(A)) throw new Error("Could not find the menu box in menu.html");
page = page.slice(0, page.indexOf(A) + A.length) + html + page.slice(page.indexOf(B));
fs.writeFileSync(file, page);
const n = D.menu.reduce((a, t) => a + t.sections.reduce((b, s) => b + (s.items || s.rows || []).length + (s.groups || []).reduce((c, g) => c + g.items.length, 0), 0), 0);
console.log(`Listo: menu.html ya tiene ${n} platos y bebidas en HTML.`);
