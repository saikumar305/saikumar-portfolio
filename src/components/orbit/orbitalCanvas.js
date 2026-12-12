const orbitSpeed = 0.00023;
const replayDuration = 2400;
const replaySpeed = 4;

export function attachOrbit(orbit, illustration, updatePaused, finishReplay) {
  const brush = orbit.getContext("2d");
  if (!brush) return null;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const fullTurn = Math.PI * 2;
  const strands = Array.from({ length: 96 }, (_, index) => {
    const angle = (index / 96) * fullTurn;
    return { angle, x: Math.cos(angle), y: Math.sin(angle) };
  });
  const turns = Array.from({ length: 40 }, (_, index) => {
    const angle = (index / 40) * fullTurn;
    return { x: Math.cos(angle), y: Math.sin(angle) };
  });
  const dotStyles = [
    { fill: "#343e26", alpha: 0.38, radius: 0.64 },
    { fill: "#29351b", alpha: 0.60, radius: 0.75 },
    { fill: "#202a15", alpha: 0.78, radius: 0.91 },
    { fill: "#15200d", alpha: 0.94, radius: 1.10 },
  ];
  const bins = dotStyles.map(() => []);
  let width = 0;
  let height = 0;
  let phase = 0;
  let replayTimeLeft = 0;
  let tiltX = 0;
  let tiltY = 0;
  let pointerX = 0;
  let pointerY = 0;
  let paused = reducedMotion.matches;
  let visible = true;
  let animationFrame = 0;
  let lastDraw = 0;

  function drawOrbit() {
    brush.clearRect(0, 0, width, height);
    const centerX = width * 0.5;
    const centerY = height * 0.52;
    const scale = Math.min(width, height) * 0.405;
    const pitch = 0.84 + tiltY * 0.28 + 0.12 * Math.sin(phase);
    const rotation = -0.59 + tiltX * 0.25 + 0.15 * Math.sin(phase * 0.6);
    const cosPitch = Math.cos(pitch);
    const sinPitch = Math.sin(pitch);
    const cosRotation = Math.cos(rotation);
    const sinRotation = Math.sin(rotation);

    brush.save();
    brush.strokeStyle = "#263214";
    brush.globalAlpha = 0.25;
    brush.lineWidth = 0.75;
    brush.setLineDash([3, 5]);
    brush.beginPath();
    brush.ellipse(centerX, centerY, scale * 1.12, scale * 0.83, -0.59, 0, fullTurn);
    brush.moveTo(centerX - scale * 1.2, centerY);
    brush.lineTo(centerX + scale * 1.2, centerY);
    brush.moveTo(centerX, centerY - scale * 1.06);
    brush.lineTo(centerX, centerY + scale * 1.06);
    brush.stroke();
    brush.restore();

    bins.forEach((bin) => { bin.length = 0; });
    for (const strand of strands) {
      const ripple = Math.sin(strand.angle * 3 + phase * 1.7);
      const fold = Math.cos(strand.angle * 2 - phase);
      const ring = 0.73 + 0.075 * fold;
      const tube = 0.245 + 0.07 * ripple;
      const twist = strand.angle * 2 + phase * 0.7;
      const cosTwist = Math.cos(twist);
      const sinTwist = Math.sin(twist);

      for (const turn of turns) {
        const u = turn.x * cosTwist - turn.y * sinTwist;
        const v = turn.x * sinTwist + turn.y * cosTwist;
        const radius = ring + tube * u;
        const x = strand.x * radius;
        const y = strand.y * radius;
        const z = (tube + 0.06) * v + 0.09 * ripple;
        const projectedY = y * cosPitch - z * sinPitch;
        const depth = y * sinPitch + z * cosPitch;
        const perspective = 1 / (1.16 - 0.20 * depth);
        const px = centerX + scale * perspective * (x * cosRotation - projectedY * sinRotation);
        const py = centerY + scale * perspective * (x * sinRotation + projectedY * cosRotation);
        const layer = Math.max(0, Math.min(3, Math.floor((depth + 0.8) * 2.45)));
        bins[layer].push(px, py);
      }
    }
    for (const [index, style] of dotStyles.entries()) {
      brush.beginPath();
      const points = bins[index];
      const radius = style.radius * (scale > 170 ? 1.15 : 0.86);
      for (let point = 0; point < points.length; point += 2) {
        brush.moveTo(points[point] + radius, points[point + 1]);
        brush.arc(points[point], points[point + 1], radius, 0, fullTurn);
      }
      brush.globalAlpha = style.alpha;
      brush.fillStyle = style.fill;
      brush.fill();
    }
    brush.globalAlpha = 1;
  }

  function animate(time) {
    animationFrame = 0;
    if (paused || !visible || document.hidden) return;
    if (!lastDraw || time - lastDraw >= 29) {
      const elapsed = lastDraw ? Math.min(time - lastDraw, 60) : 0;
      lastDraw = time;
      const timeInReplay = Math.min(replayTimeLeft, elapsed);
      const forwardTime = elapsed - timeInReplay;
      phase += (forwardTime - timeInReplay * replaySpeed) * orbitSpeed;
      replayTimeLeft -= timeInReplay;
      if (timeInReplay > 0 && replayTimeLeft === 0) finishReplay();
      tiltX += (pointerX - tiltX) * 0.12;
      tiltY += (pointerY - tiltY) * 0.12;
      drawOrbit();
    }
    animationFrame = window.requestAnimationFrame(animate);
  }

  function syncMotion() {
    if (paused || !visible || document.hidden) {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      lastDraw = 0;
    } else if (!animationFrame) {
      animationFrame = window.requestAnimationFrame(animate);
    }
  }

  function sizeOrbit() {
    width = orbit.clientWidth;
    height = orbit.clientHeight;
    const pixelRatio = Math.min(2, window.devicePixelRatio || 1);
    orbit.width = Math.round(width * pixelRatio);
    orbit.height = Math.round(height * pixelRatio);
    brush.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    drawOrbit();
  }

  function setPaused(value) {
    paused = value;
    updatePaused(paused);
    syncMotion();
  }

  function onPreferenceChange(event) {
    setPaused(event.matches);
  }

  function onPointerMove(event) {
    if (event.pointerType !== "mouse") return;
    const rect = illustration.getBoundingClientRect();
    pointerX = (event.clientX - rect.left) / rect.width * 2 - 1;
    pointerY = (event.clientY - rect.top) / rect.height * 2 - 1;
  }

  function onPointerLeave() {
    pointerX = 0;
    pointerY = 0;
  }

  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncMotion();
  });
  const resize = new ResizeObserver(sizeOrbit);
  reducedMotion.addEventListener("change", onPreferenceChange);
  illustration.addEventListener("pointermove", onPointerMove);
  illustration.addEventListener("pointerleave", onPointerLeave);
  intersection.observe(illustration);
  resize.observe(illustration);
  document.addEventListener("visibilitychange", syncMotion);
  sizeOrbit();
  setPaused(paused);

  return {
    toggle() {
      setPaused(!paused);
    },
    replay() {
      replayTimeLeft = replayDuration;
    },
    cancelReplay() {
      replayTimeLeft = 0;
    },
    disconnect() {
      reducedMotion.removeEventListener("change", onPreferenceChange);
      illustration.removeEventListener("pointermove", onPointerMove);
      illustration.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", syncMotion);
      intersection.disconnect();
      resize.disconnect();
      window.cancelAnimationFrame(animationFrame);
    },
  };
}
