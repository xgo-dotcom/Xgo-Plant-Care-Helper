"use strict";
const fs = require("fs");
const path = require("path");
const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(__dirname, "README.md"), "utf8");
let pass = 0, fail = 0;
function ok(cond, name) { if (cond) { pass++; } else { fail++; console.log("FAIL: " + name); } }
function has(s, name) { ok(html.includes(s), name || ("has " + s)); }

/* version + style family */
has("Xgo Plant Care Helper — v1000.0", "title v1000.0");
has('class="rail"', "left icon rail");
has("nav.rail button.on::after", "spacey orbit ring on selected rail button");
has("radial-gradient(1.5px 1.5px", "spacey star sparkles on rail");
has("railPopIn", "3D rail pop-in animation");
has('class="logo"', "watermark logo element");
has(".brand .logo{position:absolute", "big transparent watermark behind title");
has("opacity:.30", "watermark transparency");
has("wmFloat3d", "watermark 3D float animation");
has("font-size:15.5px", "smaller clearer base font");
has("A$20/month suggested", "suggested price badge");
has("prefers-reduced-motion", "reduced motion respected");
ok(!/https?:\/\//.test(html.replace(/href="https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^"]+"/g, 'href=""')), "no external resources except Stripe/PayPal subscription links (offline single file)");
ok(!/<img(?![^>]+src="data:image\/)/.test(html), "no external images (v4 hero embedded)");

/* pages + rail */
["home", "water", "sun", "soil", "problems", "log", "help"].forEach(p => {
  has(`data-page="${p}"`, "rail button " + p);
  has(`id="page-${p}"`, "page section " + p);
});
has("function showPage", "navigation function");

/* labelled SVG diagram, 4 steps */
has("<svg viewBox=\"0 0 640 360\"", "SVG diagram present");
["1 · Check soil", "2 · Water slowly", "3 · Light", "4 · Drain", "Labelled picture diagram", "finger 2–3 cm deep", "empty the saucer"].forEach(s => has(s, "diagram label: " + s));
[1, 2, 3, 4].forEach(i => { has(`id="svgStep${i}"`, "svg step group " + i); has(`data-step="${i}"`, "step button " + i); });
has('id="stepDetail"', "step detail panel");
has("function setStep", "step highlighting wired");

/* educational content */
["Watering — check before you pour", "Sunlight — bright, but gentle", "Soil &amp; pots", "Common problems"].forEach(s => has(s, "section: " + s));
["leafy", "succulent", "herb", "fern", "snake"].forEach(k => has(`data-plant="${k}"`, "plant picker " + k));
["dry", "moist", "wet"].forEach(k => has(`data-moist="${k}"`, "moisture checker " + k));
["bright", "direct", "medium", "low"].forEach(k => has(`data-light="${k}"`, "light checker " + k));
["leafy", "succulent", "herb", "fern"].forEach(k => has(`data-soil="${k}"`, "soil mix " + k));
["yellow", "brown", "droop", "spots", "pests", "leggy"].forEach(k => has(`data-symptom="${k}"`, "symptom picker " + k));
has("possible causes to check", "problems framed as possible causes");
has("not a diagnosis", "problems not-a-diagnosis wording");

/* honest limits */
has("general educational guide, not expert diagnosis", "honest limits headline");
has("cannot see your plant", "honest limit: cannot see plant");
has("no push notifications", "honest limit: no notifications");
has("not expert diagnosis, species identification", "footer honest limits");

/* interactive tools wired */
["calcBtn", "calcOut", "potSize", "thirst", "lightReset", "drainReset", "lightBar", "drainBar"].forEach(id => has(`id="${id}"`, "tool id " + id));
has("function estimateWaterMl", "water estimator function");
has("function wireChecklist", "checklist wiring");
ok((html.match(/class="light-check"/g) || []).length === 4, "4 light habits");
ok((html.match(/class="drain-check"/g) || []).length === 4, "4 drainage checks");

/* log + reminders localStorage manual */
has('LS_KEY="xgo-plant-care-v1000"', "localStorage key");
has("localStorage.getItem(LS_KEY)", "log loads from localStorage");
has("localStorage.setItem(LS_KEY", "log saves to localStorage");
["plantName", "plantType", "waterEvery", "lastWatered", "addPlantBtn", "copyLogBtn", "clearLogBtn", "logList", "dueSummary", "logMsg"].forEach(id => has(`id="${id}"`, "log id " + id));
has("Watered today", "mark watered button");
has("data-watered", "watered handler");
has("data-del", "delete handler");
has("Manual log saved", "manual log wording");
has("function dueInfo", "due-date logic");
has("function esc(", "HTML escaping for user names");
has("esc(p.name)", "plant names escaped in render");

/* help FAQ */
["faq1", "faq2", "faq3", "faq4"].forEach(id => has(`id="${id}"`, "faq panel " + id));
ok((html.match(/class="ghost faq-btn"/g) || []).length === 4, "4 faq buttons");

/* every button has a handler path: count buttons vs listeners */
const buttons = (html.match(/<button/g) || []).length;
ok(buttons >= 40, "at least 40 buttons (" + buttons + ")");
["railBtns.forEach", 'querySelectorAll("[data-step]")', 'querySelectorAll("[data-plant]")',
 'querySelectorAll("[data-moist]")', 'querySelectorAll("[data-light]")', 'querySelectorAll("[data-soil]")',
 'querySelectorAll("[data-symptom]")', '$("calcBtn").addEventListener', '$("addPlantBtn").addEventListener',
 '$("clearLogBtn").addEventListener', '$("copyLogBtn").addEventListener', 'querySelectorAll(".faq-btn")'
].forEach(s => has(s, "handler: " + s));

/* script parses */
const script = html.split("<script>")[1].split("</script>")[0];
let parses = true;
try { new Function(script); } catch (e) { parses = false; console.log("script parse error: " + e.message); }
ok(parses, "inline script parses");

/* pure logic: extract and run date/estimate helpers */
const helpers = script.split("/* navigation */")[0];
const sandbox = {};
new Function("sandbox", helpers + ";sandbox.todayISO=todayISO;sandbox.addDays=addDays;sandbox.daysUntil=daysUntil;sandbox.dueInfo=dueInfo;sandbox.estimateWaterMl=estimateWaterMl;sandbox.esc=esc;")(sandbox);
ok(sandbox.addDays("2026-12-28", 7) === "2027-01-04", "addDays across year");
ok(sandbox.addDays("2026-02-28", 1) === "2026-03-01", "addDays across month");
const today = sandbox.todayISO();
ok(sandbox.daysUntil(today) === 0, "daysUntil today = 0");
ok(sandbox.dueInfo({ lastWatered: today, every: 7 }).state === "ok", "freshly watered is ok");
ok(sandbox.dueInfo({ lastWatered: sandbox.addDays(today, -7), every: 7 }).state === "due", "due today state");
ok(sandbox.dueInfo({ lastWatered: sandbox.addDays(today, -10), every: 7 }).state === "overdue", "overdue state");
ok(sandbox.dueInfo({ lastWatered: sandbox.addDays(today, -10), every: 7 }).days === -3, "overdue by 3 days");
const est = sandbox.estimateWaterMl(15, "medium");
ok(est.low > 0 && est.high > est.low, "estimator returns a sensible range");
ok(sandbox.estimateWaterMl(15, "low").high < sandbox.estimateWaterMl(15, "high").low, "low thirst < high thirst");
ok(sandbox.estimateWaterMl(999, "medium").high === sandbox.estimateWaterMl(60, "medium").high, "estimator clamps pot size");
ok(sandbox.esc('<b>"x"</b>') === "&lt;b&gt;&quot;x&quot;&lt;/b&gt;", "esc escapes HTML");

/* phone-first */
has('name="viewport" content="width=device-width, initial-scale=1"', "viewport meta");
has("padding-left:68px", "rail offset for phone layout");
has("@media(max-width:520px)", "small-phone media query");
has("min-height:48px", "touch-friendly button height");

/* readme */
ok(readme.includes("v1000.0"), "readme version");
ok(readme.includes("not expert diagnosis"), "readme honest limits");
ok(readme.includes("localStorage"), "readme storage note");
ok(readme.includes("node test.js"), "readme test command");
ok(readme.includes("Preview only"), "readme preview-only note");

console.log(pass + "/" + (pass + fail) + " tests passed");
process.exit(fail ? 1 : 0);
