import { useEffect, useId, useRef, useState } from "react";
import { orbitShapes } from "./orbitalShapes.js";

const choices = [{ id: "auto", label: "Auto" }, ...orbitShapes];

export default function OrbitShapePicker({ selection, onSelect }) {
  const [open, setOpen] = useState(false);
  const picker = useRef(null);
  const trigger = useRef(null);
  const optionsId = useId();

  useEffect(() => {
    if (!open) return;

    function closeOutside(event) {
      if (!picker.current.contains(event.target)) setOpen(false);
    }

    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  function closeAndRestoreFocus() {
    setOpen(false);
    trigger.current.focus({ preventScroll: true });
  }

  return (
    <div
      className="orbit-shape-picker"
      ref={picker}
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        )
          setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          closeAndRestoreFocus();
        }
      }}
    >
      <button
        className="orbit-shapes-trigger eyebrow"
        type="button"
        aria-label="Shapes"
        aria-expanded={open}
        aria-controls={optionsId}
        ref={trigger}
        onClick={() => setOpen((previous) => !previous)}
      >
        <span className="orbit-shapes-mark" aria-hidden="true" />
      </button>
      <div
        className="orbit-shape-options"
        role="group"
        aria-label="Orbit shapes"
        id={optionsId}
        hidden={!open}
      >
        {choices.map(({ id, label }) => (
          <button
            className="orbit-shape-option eyebrow"
            type="button"
            key={id}
            aria-pressed={selection === id}
            onClick={() => {
              onSelect(id);
              closeAndRestoreFocus();
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
