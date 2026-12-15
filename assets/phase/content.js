// Copy and figures from the supplied CV. The public sites are the destinations for the two projects.
const projects = [
  {
    name: "GAG101",
    tag: "Media sharing",
    type: "Media sharing platform",
    link: "https://gag101.com/",
    cta: "Visit GAG101",
    body: "I built the web and Android apps for GAG101, a platform for sharing media. I used React for the web and Expo for Android.",
    tech: ["React", "Expo"],
    stats: [
      ["15,000+", "Registered users"],
      ["10,000+", "Android downloads"],
    ],
  },
  {
    name: "DotaCaptain",
    tag: "Strategy game",
    type: "Strategy simulation game",
    link: "https://dotacaptain.com/",
    cta: "Play DotaCaptain",
    body: "I built and launched an online strategy simulation game inspired by Dota 2.",
    tech: ["Online game", "Strategy simulation"],
    stats: [["10,000+", "Registered users"]],
  },
];
const career = [
  {
    name: "LottieFiles",
    tag: "2024 — Now",
    role: "Frontend Engineer",
    place: "Remote",
    period: "Sep 2024 — Present",
    focus: "Animation plugins",
    body: "I build plugins and integrations for design and animation software. I improve how animations render and export across tools, and I own releases, maintenance and production fixes.",
  },
  {
    name: "AirAsia",
    tag: "2022 — 2024",
    role: "Software Engineer",
    place: "Kuala Lumpur, Malaysia",
    period: "Mar 2022 — Aug 2024",
    focus: "Food delivery & ride-hailing",
    body: "I built web and mobile interfaces for food delivery and ride-hailing in the AirAsia SuperApp. I worked with cross-functional Agile teams using React, React Native and TypeScript.",
  },
  {
    name: "Freelance",
    tag: "2021 — 2022",
    role: "Web & Mobile Developer",
    place: "Remote",
    period: "Jan 2021 — Apr 2022",
    focus: "Client products",
    body: "I developed websites and mobile applications for clients using React and React Native.",
  },
  {
    name: "AccelByte",
    tag: "2021",
    role: "Software Engineer",
    place: "Yogyakarta, Indonesia",
    period: "Mar 2021 — Jun 2021",
    focus: "Web & desktop",
    body: "I developed web and desktop applications with React, TypeScript and Electron.",
  },
  {
    name: "CODEX by Telkom Indonesia",
    short: "CODEX",
    tag: "2018 — 2020",
    role: "Frontend Developer",
    place: "Jakarta, Indonesia",
    period: "Dec 2018 — Dec 2020",
    focus: "HR software & team leadership",
    body: "I led a team of engineers and coordinated delivery with business stakeholders. I built accessible internal HR applications using React, Next.js and GraphQL.",
  },
];
const person = {
  name: "Wijayanto Abdurrahman Prawirodirjo",
  email: "wijayanto.a.p@gmail.com",
  github: "https://github.com/wijayantoap",
  linkedin: "https://linkedin.com/in/wijayantoap",
};
const bio =
  "I’m a frontend engineer based in Indonesia with 7+ years of experience building web, mobile and desktop applications. I specialize in React, React Native and TypeScript.";
const skills = [
  {
    label: "Frontend",
    list: [
      "React",
      "React Native",
      "TypeScript",
      "JavaScript",
      "Next.js",
      "HTML",
      "CSS",
      "Sass",
    ],
  },
  {
    label: "Tools & libraries",
    list: [
      "Expo",
      "Electron",
      "Redux",
      "GraphQL",
      "Jest",
      "React Testing Library",
      "Git",
    ],
  },
  {
    label: "Education",
    list: [
      "B.Sc. in Information Technology",
      "Asia Pacific University & Staffordshire University",
      "Dual degree · 2015 — 2018",
    ],
  },
  {
    label: "Languages",
    list: ["Indonesian · Native", "English · Professional"],
  },
];
function figures(item) {
  return (
    '<div class="figures">' +
    item.stats
      .map(
        ([n, label]) => "<div><b>" + n + "</b><span>" + label + "</span></div>",
      )
      .join("") +
    "</div>"
  );
}
function skillList(i) {
  return (
    '<div class="skillLines">' +
    skills[i].list.map((s) => "<span>" + s + "</span>").join("") +
    "</div>"
  );
}
function rolesLabel(entry) {
  return entry.short || entry.name;
}
const icons = {
  external: "M5 19 19 5M5 5h14v14",
  right: "M3 12h18m-8-8 8 8-8 8",
  left: "M21 12H3m8-8-8 8 8 8",
  down: "M12 3v18m-8-8 8 8 8-8",
  up: "M12 21V3m-8 8 8-8 8 8",
  plus: "M12 4v16M4 12h16",
  close: "M5 5l14 14M19 5 5 19",
  play: "M6 4l13 8-13 8Z",
  pause: "M7 5v14M17 5v14",
  copy: "M9 9h12v12H9zM15 6V3H3v12h3",
  check: "M4 12l5 5L20 6",
  expand: "M4 9V4h5M15 4h5v5M4 15v5h5M15 20h5v-5",
  collapse: "M9 4v5H4M15 4v5h5m-5 11v-5h5M9 20v-5H4",
  globe:
    "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20",
  flip: "M20 10a8 8 0 0 0-14-4L3 9m0-6v6h6m-5 5a8 8 0 0 0 14 4l3-3m0 6v-6h-6",
  menu: "M2 7h20M2 17h20",
  prev: "M5 5v14M19 5 8 12l11 7Z",
  next: "M19 5v14M5 5l11 7-11 7Z",
  sound: "M2 10v4M7 6v12M12 3v18M17 7v10M22 10v4",
  muted: "M2 11v2M7 10v4M12 11v2M17 10v4M22 11v2",
};
const icon = (name) =>
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
  icons[name] +
  '"/></svg>';
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const two = (n) => String(n).padStart(2, "0");
const link = (url, label) =>
  '<a href="' +
  url +
  '" target="_blank" rel="noopener noreferrer">' +
  label +
  " " +
  icon("external") +
  "</a>";
const motion = matchMedia("(prefers-reduced-motion: reduce)");
function socials() {
  return (
    '<div class="social">' +
    link(person.github, "GitHub") +
    link(person.linkedin, "LinkedIn") +
    "</div>"
  );
}
function mail() {
  return (
    '<div class="mail"><a href="mailto:' +
    person.email +
    '">' +
    person.email +
    '</a><button data-copy aria-label="Copy email" title="Copy email">' +
    icon("copy") +
    '</button><span role="status" class="sr"></span></div>'
  );
}
document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-copy]");
  if (!b) return;
  try {
    await navigator.clipboard.writeText(person.email);
  } catch {
    const t = document.createElement("textarea");
    t.value = person.email;
    b.parentNode.appendChild(t);
    t.select();
    const ok = document.execCommand("copy");
    t.remove();
    b.focus();
    if (!ok) {
      window.prompt("Email address", person.email);
      return;
    }
  }
  b.innerHTML = icon("check");
  b.nextElementSibling.textContent = "Email copied";
  setTimeout(() => {
    b.innerHTML = icon("copy");
    b.nextElementSibling.textContent = "";
  }, 1800);
});
document
  .querySelectorAll("[data-i]")
  .forEach((el) => (el.innerHTML = icon(el.dataset.i)));
