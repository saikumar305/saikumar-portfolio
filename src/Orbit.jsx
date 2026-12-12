import { Fragment, useEffect, useRef, useState } from "react";
import { attachOrbit } from "./orbitalCanvas.js";

export default function Orbit({ labels }) {
  const figure = useRef(null);
  const canvas = useRef(null);
  const motion = useRef(null);
  const [paused, setPaused] = useState(null);

  useEffect(() => {
    const controller = attachOrbit(canvas.current, figure.current, setPaused);
    motion.current = controller;
    return () => {
      controller?.disconnect();
      motion.current = null;
    };
  }, []);

  return (
    <figure
      className="signal"
      aria-label="Abstract orbital illustration"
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
        <button
          className={`motion-button eyebrow${paused ? " is-paused" : ""}`}
          type="button"
          aria-controls="orbit"
          onClick={() => motion.current?.toggle()}
        >
          <span className="motion-icon" aria-hidden="true" />
          {/* <span>{paused ? "Play motion" : "Pause motion"}</span> */}
        </button>
      )}
    </figure>
  );
}
