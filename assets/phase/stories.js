// Original diagrams of the work described in each role. Colors come from each site.
function workDrawing(job) {
  const ink = "var(--pen)",
    paper = "var(--sheet)",
    accent = "var(--spot)",
    light = "var(--light)";
  const box = (x, y, w, h, r = 0, c = paper, l = 4) =>
    '<rect x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '" rx="' +
    r +
    '" fill="' +
    c +
    '" stroke-width="' +
    l +
    '"/>';
  const dot = (x, y, r, c = accent, l = 4) =>
    '<circle cx="' +
    x +
    '" cy="' +
    y +
    '" r="' +
    r +
    '" fill="' +
    c +
    '" stroke-width="' +
    l +
    '"/>';
  const path = (d, c = "none", l = 4, stroke = ink) =>
    '<path d="' +
    d +
    '" fill="' +
    c +
    '" stroke-width="' +
    l +
    '" stroke="' +
    stroke +
    '"/>';
  const turn = (angle, content) =>
    '<g transform="rotate(' + angle + ' 240 181)">' + content + "</g>";
  const windowFrame = (x, y, w, h, c = paper) =>
    box(x + 10, y + 12, w, h, 15, ink) +
    box(x, y, w, h, 15, c) +
    path("M" + x + " " + (y + 33) + "h" + w) +
    [17, 32, 47].map((dx) => dot(x + dx, y + 17, 4, ink, 0)).join("");
  const monitor = (x, y, w, h) =>
    box(x + 9, y + 7, w, h, 24, ink) +
    box(x, y, w, h, 24, light) +
    box(x + 8, y + 8, w - 16, h - 16, 17, paper, 2) +
    box(x + w * 0.34, y + 13, w * 0.32, 8, 4, ink, 0);
  const cursor = path("M353 226l60 35-28 5 12 27-15 7-13-28-20 19Z", accent, 5);
  let output = "";
  if (job === 0) {
    // A keyframed Bézier path in a layered motion-design canvas.
    const screen =
      windowFrame(51, 49, 342, 223, light) + box(66, 96, 313, 160, 8, paper, 2);
    const points = [
      [93, 215],
      [233, 164],
      [348, 124],
    ];
    const curve =
      path("M93 215C149 207 171 98 233 164S305 213 348 124", "none", 9) +
      path("M165 95L300 234", "none", 2) +
      dot(165, 95, 7, accent, 3) +
      dot(300, 234, 7, accent, 3) +
      points.map(([x, y]) => box(x - 8, y - 8, 16, 16, 1, accent, 3)).join("");
    const timeline =
      box(130, 243, 292, 74, 12, ink) +
      box(124, 237, 292, 74, 12, light) +
      path("M145 258v31l24-15Z", ink) +
      path("M190 273h204", "none", 3) +
      [210, 282, 370]
        .map((x) => path("M" + x + " 262l11 11-11 11-11-11Z", accent, 3))
        .join("") +
      path("M282 242v63", "none", 3);
    output = turn(-9, screen + curve) + turn(5, timeline) + turn(-16, cursor);
  } else if (job === 1) {
    const street = path(
      "M30 100L140 68 290 133 423 67 448 273 298 324 159 255 58 301Z",
      paper,
    );
    const lanes = path(
      "M50 221L195 164 281 206 433 144M106 81l17 113 103-5 44 121M345 108l10 66-40 14 22 121M41 152l74-20M91 206l15 79",
      "none",
      7,
      accent,
    );
    const route =
      path("M96 225L175 192 281 238 374 201V130", "none", 8) +
      dot(96, 225, 11, light);
    const pin = (x, y) =>
      '<g transform="translate(' +
      x +
      " " +
      y +
      ')">' +
      path(
        "M0 0C-10-14-48-48-48-82a48 48 0 0 1 96 0C48-49 11-13 0 0Z",
        accent,
        5,
      ) +
      dot(0, -82, 18, light) +
      "</g>";
    output =
      turn(-5, street + lanes + route + pin(97, 214) + pin(374, 189)) +
      turn(
        8,
        monitor(190, 36, 141, 273) +
          dot(260, 154, 48, accent, 3) +
          path("M237 182l21-63 26 63-25-13Z", light) +
          box(213, 231, 96, 23, 11, accent, 3) +
          box(236, 286, 50, 5, 3, ink, 0),
      );
  } else if (job === 2) {
    output =
      turn(
        -7,
        windowFrame(38, 54, 331, 225, light) +
          box(56, 108, 169, 147, 5, accent) +
          dot(127, 157, 23, light) +
          path("M57 237l50-46 30 24 51-64 36 34v69H57Z", paper) +
          path("M243 126h99M243 146h60M243 189h89M243 202h82", "none", 7) +
          box(242, 228, 57, 19, 9, ink, 0),
      ) +
      turn(
        9,
        monitor(297, 33, 137, 258) +
          box(316, 72, 99, 77, 7, accent) +
          dot(353, 97, 12, light) +
          path("M317 138l27-21 21 9 31-29 19 18v34h-98Z", paper) +
          path("M318 172h89M318 190h57M318 209h68", "none", 6) +
          box(321, 236, 80, 17, 9, ink, 0),
      );
  } else if (job === 3) {
    const stand =
      path("M189 253h102l14 57H175Z", paper) + box(139, 301, 202, 16, 8, ink);
    const display =
      box(48, 37, 384, 231, 16, light) +
      box(60, 50, 360, 183, 6, ink) +
      dot(240, 250, 6, ink, 0);
    const editor =
      windowFrame(111, 16, 250, 187, accent) +
      path("M191 98l-34 26 34 25M281 98l34 26-34 25M247 83l-25 86", "none", 12);
    output = stand + display + turn(-8, editor) + cursor;
  } else {
    const personIcon = (x, y, c) =>
      '<g transform="translate(' +
      x +
      " " +
      y +
      ')">' +
      box(-43, -39, 93, 86, 9, ink) +
      box(-48, -44, 93, 86, 9, c) +
      dot(-2, -11, 15, light) +
      path("M-31 28q4-24 29-24t29 24Z", light, 3) +
      "</g>";
    output = turn(
      -5,
      path("M240 92v159M82 244v-67h316v67", "none", 8) +
        [82, 240, 398].map((x) => personIcon(x, 254, paper)).join("") +
        personIcon(240, 76, accent) +
        dot(240, 177, 10, accent) +
        path("M301 76l16 16 31-37", "none", 10),
    );
  }
  return (
    '<svg class="workArt" viewBox="0 0 480 360" aria-hidden="true" style="stroke:' +
    ink +
    ';stroke-linejoin:round;stroke-linecap:round">' +
    output +
    "</svg>"
  );
}
