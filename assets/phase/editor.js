(() => {
  const stage = $(".editor"),
    play = $("#playhead"),
    scrub = $("#scrub"),
    split = $("#split"),
    curve = $("#spline"),
    len = curve.getTotalLength();
  let current = 53,
    playing = !motion.matches,
    visible = false,
    last,
    tiltX = -7,
    tiltY = -16,
    drag;
  function paint() {
    const value = Math.round(current);
    scrub.value = value;
    $("#frameNo").textContent = String(value).padStart(3, "0") + " f";
    $(".lineControl").style.setProperty("--at", (current / 120) * 100 + "%");
    const pt = curve.getPointAtLength(len * (0.03 + (current / 120) * 0.94));
    $("#beacon").setAttribute(
      "transform",
      "translate(" + pt.x + " " + pt.y + ")",
    );
  }
  function state() {
    play.title = playing ? "Pause motion path" : "Play motion path";
    play.setAttribute("aria-label", play.title);
    play.innerHTML = icon(playing ? "pause" : "play");
  }
  function update(now) {
    if (playing && visible) {
      current = (current + Math.min(60, now - (last || now)) * 0.012) % 120;
      paint();
    }
    last = now;
    requestAnimationFrame(update);
  }
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(
    stage,
  );
  function rotate(x, y) {
    tiltX = Math.max(-28, Math.min(25, x));
    tiltY = Math.max(-42, Math.min(40, y));
    stage.style.setProperty("--rx", tiltX + "deg");
    stage.style.setProperty("--ry", tiltY + "deg");
  }
  stage.onpointerdown = (e) => {
    if (e.target.closest("button,input,.timeline")) return;
    stage.setPointerCapture(e.pointerId);
    drag = [e.clientX, e.clientY, tiltX, tiltY];
    stage.classList.add("grabbing");
  };
  stage.onpointermove = (e) => {
    if (drag)
      rotate(
        drag[2] - (e.clientY - drag[1]) * 0.28,
        drag[3] + (e.clientX - drag[0]) * 0.32,
      );
  };
  stage.onlostpointercapture = () => {
    drag = null;
    stage.classList.remove("grabbing");
  };
  stage.onkeydown = (e) => {
    if (e.target !== stage || !e.key.startsWith("Arrow")) return;
    e.preventDefault();
    rotate(
      tiltX + (e.key === "ArrowUp" ? -5 : e.key === "ArrowDown" ? 5 : 0),
      tiltY + (e.key === "ArrowLeft" ? -6 : e.key === "ArrowRight" ? 6 : 0),
    );
  };
  play.onclick = () => {
    playing = !playing;
    state();
  };
  scrub.oninput = () => {
    playing = false;
    current = +scrub.value;
    state();
    paint();
  };
  split.onclick = () => {
    const open = stage.classList.toggle("open");
    split.setAttribute("aria-pressed", open);
    split.innerHTML =
      icon(open ? "collapse" : "expand") +
      "<span>" +
      (open ? "Join layers" : "Separate layers") +
      "</span>";
    rotate(-7, open ? -33 : -16);
  };
  motion.addEventListener("change", (e) => {
    if (e.matches) {
      playing = false;
      state();
    }
  });
  state();
  paint();
  requestAnimationFrame(update);
})();
