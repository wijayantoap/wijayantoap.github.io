// Interactive illustration of a strategy match, independent of the game client.
function startBoard() {
  const canvas = $("#tactics"),
    switcher = $("#dota .art-control"),
    T = window.THREE;
  let renderer;
  try {
    renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch {
    canvas.style.background =
      "url(/assets/phase/formation.webp) center/contain no-repeat";
    canvas.removeAttribute("tabindex");
    canvas.setAttribute("aria-label", "Strategy board");
    canvas.style.cursor = "auto";
    switcher.hidden = true;
    return;
  }
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-5.9, 5.9, 5.38, -5.38, 0.1, 50),
    table = new T.Group();
  camera.position.set(0, 10.8, 12);
  camera.lookAt(0, 0.25, 0);
  scene.add(table);
  function mesh(g, m, x, y, z, parent = table) {
    const part = new T.Mesh(g, m);
    parent.add(part);
    part.position.set(x, y, z);
    return part;
  }
  const steel = (color, metalness = 0.45, roughness = 0.33) =>
    new T.MeshStandardMaterial({ color, metalness, roughness });
  const lit = (c) => new T.MeshBasicMaterial({ color: c });
  const tiles = [steel(0x26252b), steel(0x4b4952)],
    metal = steel(0xc1c9d5),
    base = steel(0x181519),
    heat = lit(0xff6535),
    ice = lit(0x8cdeff),
    amber = steel(0xff6826, 0.15),
    blue = steel(0x77beff, 0.14);
  scene.add(new T.HemisphereLight(0xb8d4ff, 0x774422, 1.43));
  for (const [intensity, c, x, y, z] of [
    [3.3, 0xffe6bc, 5, 6, 5],
    [3.3, 0x8ccaff, -4, 5, -3],
    [3.4, 0xff4c28, 2, 1, -3],
  ]) {
    const l = new T.DirectionalLight(c, intensity);
    l.position.set(x, y, z);
    scene.add(l);
  }
  const slab = new T.BoxGeometry(0.965, 0.22, 0.965),
    stone = new T.BoxGeometry(7.16, 0.16, 7.16);
  mesh(stone, base, 0, -0.35, 0);
  mesh(new T.BoxGeometry(7.1, 0.045, 7.1), heat, 0, -0.25, 0);
  mesh(stone, base, 0, -0.15, 0);
  for (let x = -3; x <= 3; x++)
    for (let z = -3; z <= 3; z++) {
      mesh(slab, tiles[(x + z + 6) % 2], x, 0.03, z);
      if (Math.abs(z - x) < 1)
        mesh(new T.BoxGeometry(0.06, 0.012, 0.06), heat, x, 0.16, z);
    }
  const plans = [
    [
      [-3, 1],
      [-2, 2],
      [-1, 1],
      [0, 3],
      [1, 2],
      [-1, -2],
      [0, -3],
      [1, -1],
      [2, -2],
      [3, -1],
    ],
    [
      [-3, 0],
      [-2, 0],
      [-1, 2],
      [0, 1],
      [2, 2],
      [-2, -2],
      [0, -1],
      [1, 0],
      [2, 0],
      [3, 0],
    ],
    [
      [-2, 2],
      [-1, 1],
      [0, 1],
      [1, 1],
      [2, 2],
      [-2, -2],
      [-1, -1],
      [0, -1],
      [1, -1],
      [2, -2],
    ],
  ];
  const pieces = [],
    circles = new T.RingGeometry(0.37, 0.395, 40);
  for (let i = 0; i < 10; i++) {
    const p = new T.Group(),
      warm = i < 5,
      accent = warm ? heat : ice,
      body = warm ? amber : blue;
    table.add(p);
    pieces.push(p);
    function ring(rt, rb, h, y, mat) {
      mesh(new T.CylinderGeometry(rt, rb, h, 20), mat, 0, y, 0, p);
    }
    const halo = mesh(circles, accent, 0, 0.151, 0, p);
    halo.rotation.x = -Math.PI / 2;
    ring(0.31, 0.33, 0.12, 0.23, base);
    ring(0.305, 0.31, 0.043, 0.31, accent);
    ring(0.22, 0.31, 0.08, 0.37, metal);
    ring(0.11, 0.22, 0.38, 0.58, body);
    ring(0.19, 0.13, 0.07, 0.78, metal);
    if (i === 2 || i === 7) {
      const gem = mesh(new T.OctahedronGeometry(0.35), body, 0, 1.08, 0, p);
      gem.scale.y = 1.35;
      mesh(new T.OctahedronGeometry(0.15), accent, 0, 1.75, 0, p);
    } else mesh(new T.SphereGeometry(0.205, 24, 16), body, 0, 0.989, 0, p);
    p.position.set(plans[0][i][0], 0, plans[0][i][1]);
  }
  let plan = 0,
    from = [],
    mix = 1,
    angle = 0.57,
    drag,
    live = false,
    draw = true,
    prev = 0;
  const size = () => {
    renderer.setPixelRatio(Math.min(2, devicePixelRatio));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    draw = true;
  };
  new ResizeObserver(size).observe(canvas);
  size();
  new IntersectionObserver(([e]) => {
    live = e.isIntersecting;
    draw = true;
  }).observe(canvas);
  switcher.onclick = () => {
    from = pieces.map((p) => p.position.clone());
    plan = (plan + 1) % 3;
    mix = 0;
    draw = true;
  };
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    drag = e.clientX;
  };
  canvas.onpointermove = (e) => {
    if (drag == null) return;
    angle += (e.clientX - drag) * 0.011;
    drag = e.clientX;
    draw = true;
  };
  canvas.onlostpointercapture = () => (drag = null);
  canvas.onkeydown = (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      angle += e.key === "ArrowRight" ? 0.24 : -0.24;
      draw = true;
    }
  };
  function tick(now) {
    requestAnimationFrame(tick);
    if (!live || (!draw && mix === 1)) return;
    if (mix < 1) {
      mix = motion.matches
        ? 1
        : Math.min(1, mix + Math.min(45, now - prev) * 0.0014);
      pieces.forEach((p, i) => {
        const a = from[i],
          b = plans[plan][i],
          v = mix * mix * (3 - 2 * mix);
        p.position.set(
          a.x + (b[0] - a.x) * v,
          Math.sin(Math.PI * v) * (0.4 + (i % 3)) * 0.48,
          a.z + (b[1] - a.z) * v,
        );
      });
    }
    prev = now;
    table.rotation.y = angle;
    renderer.render(scene, camera);
    draw = false;
  }
  tick(0);
}
// Load Three.js only as the visitor approaches the board.
const boardCanvas = document.getElementById("tactics");
const nearby = new IntersectionObserver(
  ([entry]) => {
    if (!entry.isIntersecting) return;
    nearby.disconnect();
    const library = document.createElement("script");
    library.src = "/assets/phase/three.min.js";
    library.onload = startBoard;
    library.onerror = startBoard;
    document.head.append(library);
  },
  { rootMargin: "800px 0px" },
);
nearby.observe(boardCanvas);
