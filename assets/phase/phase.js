function renderPrint(n) {
  const t = n === 0 ? "#c1ff47" : n === 1 ? "#a5abff" : "#ff7956";
  let wave = "";
  for (let k = 0; k < 47; k++) {
    const y = 220 - k * 2.65;
    wave +=
      '<path d="M-25 ' +
      y +
      " q 30 " +
      (k - 20) +
      " 65 " +
      (k * 0.8 - 50) +
      " T 116 " +
      (y + k * 0.7 - 15) +
      " Q 172 " +
      (y + k * 0.2 - 50) +
      " 215 " +
      (y - 15) +
      '" stroke="' +
      t +
      '" fill="none" stroke-width="1.1"/>';
  }
  const view =
    n === 0
      ? '<circle cx="125" cy="70" r="41" fill="' + t + '"/>' + wave
      : n === 1
        ? Array.from(
            { length: 48 },
            (_, k) =>
              '<ellipse cx="100" cy="103" rx="44" ry="91" transform="rotate(' +
              k * 3 +
              ' 100 103)" stroke="' +
              t +
              '"/>',
          ).join("")
        : Array.from(
            { length: 36 },
            (_, k) =>
              '<rect x="' +
              (6 + k * 2.4) +
              '" y="' +
              (11 + k * 2.4) +
              '" width="' +
              (188 - k * 4.8) +
              '" height="' +
              (188 - k * 4.8) +
              '" transform="rotate(' +
              k * 2.5 +
              ' 100 105)" stroke="' +
              t +
              '"/>',
          ).join("");
  return (
    '<span class="print p' +
    n +
    '"><span class="micro">GAG101 &nbsp; / &nbsp; 0' +
    (n + 1) +
    '</span><svg viewBox="0 0 200 210" aria-hidden="true">' +
    view +
    '</svg><span class="printfoot">♡ &nbsp; ◯ &nbsp; ↗</span></span>'
  );
}
const art = [
  '<button class="fan" aria-label="Shuffle media prints">' +
    [2, 1, 0].map(renderPrint).join("") +
    '</button><button class="art-control">Shuffle prints ' +
    icon("flip") +
    "</button>",
  '<canvas id="tactics" tabindex="0" aria-label="Strategy board. Drag or use left and right arrows to rotate."></canvas><button class="art-control">Change formation ' +
    icon("flip") +
    "</button>",
];
$("#work").innerHTML = projects
  .map(
    (p, i) =>
      '<article id="' +
      (i ? "dota" : "gag") +
      '" class="spot"><div class="showcase">' +
      art[i] +
      '</div><div class="case"><div class="micro eyebrow">03 &nbsp; / &nbsp; Independent projects &nbsp; / &nbsp; ' +
      two(i + 1) +
      "</div><h2>" +
      p.name +
      "<span>.</span></h2><b>" +
      p.type +
      "</b><p>" +
      p.body +
      "</p>" +
      figures(p) +
      link(p.link, p.cta) +
      "</div></article>",
  )
  .join("");
const fan = $(".fan");
let frame = -1;
function shuffle() {
  frame = (frame + 1) % 3;
  $$(".print").forEach(
    (card, i) => (card.dataset.slot = (2 - i - frame + 3) % 3),
  );
}
shuffle();
fan.onclick = $("#gag .art-control").onclick = shuffle;
fan.onpointermove = (e) => {
  if (motion.matches) return;
  const bounds = fan.getBoundingClientRect();
  fan.style.setProperty(
    "--angle",
    ((e.clientX - bounds.left) / bounds.width - 0.5) * 30 + "deg",
  );
  fan.style.setProperty(
    "--lift",
    ((e.clientY - bounds.top) / bounds.height - 0.5) * -30 + "deg",
  );
};
fan.onpointerleave = () => {
  fan.style.cssText = "";
};
$(".ruler").innerHTML = career
  .map(
    (c, i) =>
      "<button><time>" +
      c.period.slice(4, 8) +
      "</time><span>" +
      rolesLabel(c) +
      "</span></button>",
  )
  .join("");
const stops = $$(".ruler button");
function position(n) {
  const r = career[n];
  setStudy(n);
  stops.forEach((b, i) => b.setAttribute("aria-pressed", n === i));
  $(".ruler").style.setProperty("--progress", n * 25 + "%");
  $(".job").innerHTML =
    '<div class="micro">' +
    r.period +
    " &nbsp;/&nbsp; " +
    r.place +
    "</div><h2>" +
    rolesLabel(r) +
    "<span>.</span></h2><b>" +
    (r.short ? r.name + "<br>" : "") +
    r.role +
    "</b><p>" +
    r.body +
    "</p>";
  if (!motion.matches)
    $(".job").animate(
      [
        { opacity: 0.15, transform: "translateY(18px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 330 },
    );
}
stops.forEach((button, i) => {
  button.onclick = () => {
    position(i);
    history.replaceState(null, "", "#" + roleIds[i]);
  };
  button.onkeydown = (e) => {
    if (!e.key.startsWith("Arrow")) return;
    e.preventDefault();
    const j = (i + (["ArrowDown", "ArrowRight"].includes(e.key) ? 1 : 4)) % 5;
    stops[j].click();
    stops[j].focus();
  };
});

$(".identity").innerHTML =
  '<div class="portrait"><img src="/assets/media/wijayanto-portrait.webp" alt="Wijayanto A.P."><span></span></div><div><h2>' +
  person.name +
  "<span>.</span></h2><p>" +
  bio +
  '</p><div class="switcher">' +
  skills.map((s) => "<button>" + s.label + "</button>").join("") +
  '</div><div class="stack" aria-live="polite"></div></div>';
const tabs = $$(".switcher button");
tabs.forEach(
  (b, i) =>
    (b.onclick = () => {
      tabs.forEach((t) => t.setAttribute("aria-pressed", t === b));
      $(".stack").innerHTML = skillList(i);
    }),
);
tabs[0].click();
$("#links").innerHTML = mail() + socials();
const anchors = $$(".rail a");
function track() {
  let match = anchors[0];
  anchors.forEach((a) => {
    if ($(a.hash).getBoundingClientRect().top < innerHeight * 0.38) match = a;
  });
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2)
    match = anchors.at(-1);
  anchors.forEach((a) => a.classList.toggle("current", a === match));
}
document.addEventListener("scroll", track, { passive: true });
track();

const roleIds = ["lottiefiles", "airasia", "freelance", "accelbyte", "telkom"];
$(".careerStrip").innerHTML = career
  .map(
    (c, i) =>
      '<a href="#' +
      roleIds[i] +
      '"><time>' +
      c.tag +
      "</time><strong>" +
      rolesLabel(c) +
      "</strong></a>",
  )
  .join("");

function setStudy(i) {
  const study = $(".study");
  study.innerHTML =
    workDrawing(i) + '<div class="micro">' + career[i].focus + "</div>";
  if (!motion.matches)
    study.animate(
      [
        { opacity: 0, transform: "translateY(18px) rotate(-6deg)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 480, easing: "cubic-bezier(.2,.7,.22,1)" },
    );
}
position(0);

// Keep previous portfolio links useful when the destination lives in a tab.
function jumpToSection(initial = false) {
  const key = location.hash.slice(1);
  const role = roleIds.indexOf(key);
  const aliases = new Map([
    ["university", "about"],
    ["education", "about"],
    ["gag101", "gag"],
    ["dotacaptain", "dota"],
    ["welcome", "top"],
    ["frontierra", "work"],
  ]);
  const destination = role >= 0 ? "experience" : aliases.get(key) || key;
  if (role >= 0) position(role);
  if (key === "university" || key === "education") tabs[2].click();
  if (initial || key !== destination) {
    document
      .getElementById(destination)
      ?.scrollIntoView({
        behavior: initial || motion.matches ? "instant" : "smooth",
      });
  }
}
window.addEventListener("hashchange", () => jumpToSection());
window.addEventListener(
  "load",
  () => {
    if (location.hash) jumpToSection(true);
  },
  { once: true },
);
for (const anchor of $$(".careerStrip a, .roleline a")) {
  anchor.addEventListener("click", () => {
    if (anchor.hash === location.hash) jumpToSection();
  });
}
