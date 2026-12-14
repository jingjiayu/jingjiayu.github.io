(() => {
  const whale = document.querySelector(".whale-follower");
  const desktop = matchMedia("(min-width: 48rem) and (prefers-reduced-motion: no-preference)");
  const interactive = "a, button, input, textarea, select, label, [contenteditable]";
  const turnSpeed = Math.PI * 0.92; // Same angular speed while cruising and docking.
  const swimSpeed = 225; // CSS pixels per second, including the return trip.
  const restHeading = -3 * Math.PI / 4;
  const restDelay = 440;
  let target;
  let pointer;
  let frame = 0;
  let lastTime = 0;
  let restTimer = 0;
  let resting = false;

  // The SVG points right. Its midpoint is the pivot for each turn.
  const position = { x: 0, y: 0 };
  let angle = 0;
  let desiredAngle = 0;

  function hide() {
    if (frame) cancelAnimationFrame(frame);
    clearTimeout(restTimer);
    frame = 0;
    resting = false;
    lastTime = 0;
    pointer = null;
    target = null;
    whale.classList.remove("is-visible");
  }

  function configure() {
    hide();
    whale.hidden = !desktop.matches;
  }

  function crosses(point, heading, selector) {
    const length = whale.offsetWidth * 0.41;
    const dx = Math.cos(heading) * length;
    const dy = Math.sin(heading) * length;
    return [[point.x, point.y], [point.x - dx, point.y - dy], [point.x + dx, point.y + dy]]
      .some(([px, py]) => document.elementFromPoint(px, py)?.closest(selector));
  }

  function chooseTarget() {
    const margin = Math.ceil(whale.offsetWidth * 0.52);
    // Prefer a position down and right at rest. Other offsets keep it visible near edges and links.
    const offsets = resting
      ? [[37, 40], [48, 31], [30, 51], [-37, 40], [37, -40], [-37, -40]]
      : [[22, 36], [-22, 36], [22, -36], [-22, -36]];
    const heading = resting ? restHeading : angle;
    const candidates = offsets.map(([dx, dy]) => ({
      x: Math.max(margin, Math.min(innerWidth - margin, pointer.x + dx)),
      y: Math.max(margin, Math.min(innerHeight - margin, pointer.y + dy)),
      dx, dy
    }));
    const available = candidates.filter(point =>
      Math.hypot(point.x - pointer.x, point.y - pointer.y) >= 29 && !crosses(point, heading, interactive)
    );
    const sameSide = resting ? undefined : available.find(point => point.dx === target?.dx && point.dy === target?.dy);
    return sameSide ?? available[0] ?? candidates[0];
  }

  function render(timestamp) {
    const elapsed = lastTime ? (timestamp - lastTime) / 1000 : 0;
    lastTime = timestamp;
    const dx = target.x - position.x;
    const dy = target.y - position.y;
    const distance = Math.hypot(dx, dy);
    const remaining = distance > swimSpeed * elapsed;
    // Normalize the direction so a distant target never increases speed.
    const fraction = remaining ? swimSpeed * elapsed / distance : 1;
    position.x += dx * fraction;
    position.y += dy * fraction;
    const docking = resting && distance < 36;
    if (docking) desiredAngle = restHeading;
    else if (distance > 1) desiredAngle = Math.atan2(dy, dx);
    const difference = desiredAngle - angle;
    const turn = Math.atan2(Math.sin(difference), Math.cos(difference));
    const maxTurn = turnSpeed * elapsed;
    angle += Math.sign(turn) * Math.min(Math.abs(turn), maxTurn);

    whale.style.transform = `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%) rotate(${angle}rad)`;
    whale.classList.add("is-visible");

    if (remaining || Math.abs(turn) > maxTurn || (resting && !docking)) {
      frame = requestAnimationFrame(render);
    } else {
      frame = 0;
      lastTime = 0;
    }
  }

  // When the pointer leaves, anchor the resting whale to the portrait in page space.
  function returnToPortrait() {
    const portrait = document.querySelector(".portrait");
    if (!target || !portrait || whale.hidden) return hide();
    clearTimeout(restTimer);
    pointer = null;
    resting = true;
    const photo = portrait.getBoundingClientRect();
    const name = document.querySelector(".profile h1").getBoundingClientRect();
    const edge = document.querySelector(".profile").getBoundingClientRect().right;
    const width = whale.offsetWidth;
    target = {
      x: Math.min(photo.right + width * 0.36, edge - width * 0.48),
      y: name.top + name.height / 2
    };
    if (!frame) frame = requestAnimationFrame(render);
  }

  function follow() {
    const next = chooseTarget();
    if (!target) {
      position.x = next.x;
      position.y = next.y;
      angle = desiredAngle = Math.atan2(pointer.y - position.y, pointer.x - position.x);
    }
    target = next;
    if (!frame) frame = requestAnimationFrame(render);
  }

  document.addEventListener("pointermove", event => {
    if (whale.hidden || document.hidden || event.pointerType !== "mouse") {
      hide();
      return;
    }
    const { clientX: x, clientY: y } = event;
    if (pointer?.x === x && pointer.y === y) return;
    // If the portrait has scrolled out of sight, resume at the viewport edge.
    if (!pointer && target) {
      position.y = Math.max(-whale.offsetWidth / 2, Math.min(position.y, innerHeight + whale.offsetWidth / 2));
    }
    pointer = { x, y };
    resting = false;
    follow();
    clearTimeout(restTimer);
    restTimer = setTimeout(() => {
      resting = true;
      follow();
    }, restDelay);
  }, { passive: true });

  window.addEventListener("scroll", () => {
    if (pointer) follow();
    else if (target) {
      const previousY = target.y;
      returnToPortrait();
      if (target) position.y += target.y - previousY;
    }
  }, { passive: true });
  window.addEventListener("resize", () => pointer ? follow() : returnToPortrait());
  window.addEventListener("blur", returnToPortrait);
  document.documentElement.addEventListener("pointerleave", returnToPortrait);
  document.addEventListener("pointerdown", event => { if (event.pointerType !== "mouse") hide(); }, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) returnToPortrait();
    lastTime = 0;
  });
  desktop.addEventListener("change", configure);
  configure();
})();
