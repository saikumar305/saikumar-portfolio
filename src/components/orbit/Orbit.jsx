import { Fragment, useEffect, useRef, useState } from "react";
import OrbitShapePicker from "./OrbitShapePicker.jsx";
import { attachOrbit } from "./orbitalCanvas.js";
import { orbitShapes } from "./orbitalShapes.js";
import "./orbitalEffects.css";

const replayWord = "gosched";

export default function Orbit({ labels, initials, settings }) {
  const figure = useRef(null);
  const canvas = useRef(null);
  const motion = useRef(null);
  const orbitControl = useRef(null);
  const activations = useRef(0);
  const typed = useRef("");
  const [paused, setPaused] = useState(null);
  const [selection, setSelection] = useState("auto");
  const [shape, setShape] = useState("orbit");
  const [effect, setEffect] = useState(null);

  useEffect(() => {
    const controller = attachOrbit(canvas.current, figure.current, {
      settings,
      updatePaused: setPaused,
      updateShape: setShape,
      finishReplay: () => setEffect(null),
    });
    motion.current = controller;
    setSelection("auto");
    setShape("orbit");
    return () => {
      controller?.disconnect();
      motion.current = null;
    };
  }, [settings]);

  function touchOrbit() {
    motion.current?.cancelReplay();
    activations.current += 1;

    if (activations.current === 3) {
      activations.current = 0;
      setEffect({ kind: "signature" });
    } else {
      setEffect({ kind: "pulse", count: activations.current });
    }
  }

  function replayOrbit() {
    if (!motion.current) return;
    activations.current = 0;
    typed.current = "";
    motion.current.replay();
    setEffect({ kind: "replay" });
    orbitControl.current.focus({ preventScroll: true });
  }

  function detectReplay(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.repeat || !/^[a-z]$/i.test(event.key)) return;

    typed.current = (typed.current + event.key.toLowerCase()).slice(-replayWord.length);
    if (typed.current === replayWord) replayOrbit();
  }

  function selectShape(option) {
    motion.current?.cancelReplay();
    motion.current?.select(option);
    activations.current = 0;
    setEffect(null);
    setSelection(option);
  }

  const selectionMessage = selection === "auto"
    ? "Auto mode selected."
    : `${orbitShapes.find(({ id }) => id === selection).label} selected.`;
  const effectMessage = {
    signature: `${initials} signature revealed.`,
    replay: paused ? "Replay queued. Play motion to begin." : "Replaying the orbit.",
    pulse: "Orbital pulse sent.",
  }[effect?.kind];

  return (
    <figure
      className="signal"
      aria-label="Interactive particle illustration"
      data-orbit-selection={selection}
      data-orbit-shape={shape}
      data-orbit-effect={effect?.kind}
      data-orbit-paused={paused || undefined}
      ref={figure}
    >
      <span className="figure-label eyebrow">
        {labels.map((label, index) => (
          <Fragment key={label}>
            {index > 0 && <br />}
            {label}
          </Fragment>
        ))}
      </span>
      <div className="figure-frame" aria-hidden="true">
        <b />
        <b />
        <b />
        <b />
      </div>
      <canvas id="orbit" ref={canvas} aria-hidden="true" />
      {paused !== null && (
        <>
          <button
            className="orbit-control"
            type="button"
            aria-label="Explore the orbit"
            aria-describedby="orbit-hint"
            aria-controls="orbit"
            ref={orbitControl}
            onClick={touchOrbit}
            onKeyDown={detectReplay}
            onBlur={() => { typed.current = ""; }}
          />
          <p className="sr-only" id="orbit-hint">
            Activate to send a pulse. Three activations reveal the signature.
            Type gosched here to replay the orbit.
          </p>
          <div className="orbit-actions">
            <OrbitShapePicker selection={selection} onSelect={selectShape} />
            {effect?.kind === "signature" && (
              <button type="button" className="orbit-note orbit-replay-button eyebrow" onClick={replayOrbit}>
                Replay orbit
              </button>
            )}
            {effect?.kind === "replay" && (
              <span className="orbit-note eyebrow" aria-hidden="true">{paused ? "Replay queued" : "gosched / replay"}</span>
            )}
          </div>
          <button
            className={`motion-button eyebrow${paused ? " is-paused" : ""}`}
            type="button"
            aria-label={paused ? "Play motion" : "Pause motion"}
            aria-controls="orbit"
            onClick={() => motion.current?.toggle()}
          >
            <span className="motion-icon" aria-hidden="true" />
          </button>
        </>
      )}
      {effect?.kind === "pulse" && <div className="orbit-echo" key={effect.count} aria-hidden="true" />}
      {effect?.kind === "signature" && (
        <span className="orbit-signature" aria-hidden="true">{initials}</span>
      )}
      <span className="sr-only" role="status">{effectMessage ?? selectionMessage}</span>
    </figure>
  );
}
