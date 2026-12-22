import React, { useEffect, useMemo, useRef, useState } from "react";
import "../css/MindSparkBox3D.css";

// Put the six supplied textures in public/models/mindspark-kit/.
// This component uses CSS 3D, so no Three.js dependency is needed.
const ASSET_ROOT = "/models/mindspark-kit";

const FACES = [
  { id: "front", name: "QR / Website", file: "qr-side.webp", x: 0, y: 0 },
  { id: "right", name: "MindSpark Logo", file: "logo-side.webp", x: 0, y: -90 },
  { id: "left", name: "Circuit Design", file: "circuit-side.webp", x: 0, y: 90 },
  { id: "back", name: "Origin Label", file: "origin-side.webp", x: 0, y: 180 },
  { id: "top", name: "Top Label", file: "top.webp", x: -90, y: 0 },
  { id: "bottom", name: "Folded Base", file: "bottom.webp", x: 90, y: 0 },
];

const DEFAULT_ANGLE = { x: -20, y: -30 };
const clamp = (value, minimum, maximum) =>
  Math.min(maximum, Math.max(minimum, value));

export default function MindSparkBox3D({ mode = "standalone" }) {
  const [rotation, setRotation] = useState(DEFAULT_ANGLE);
  const [zoom, setZoom] = useState(1);
  const [spinning, setSpinning] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [demonstrating, setDemonstrating] = useState(false);
  const [activeFace, setActiveFace] = useState("explore");
  const pointer = useRef(null);
  const animationFrame = useRef(null);
  const demoPlayed = useRef(false);

  const stopMotion = () => {
    setSpinning(false);
    setDemonstrating(false);
    if (animationFrame.current) {
      cancelAnimationFrame(animationFrame.current);
      animationFrame.current = null;
    }
  };

  useEffect(() => {
    if (demoPlayed.current) return undefined;
    demoPlayed.current = true;

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return undefined;

    const start = performance.now();
    const duration = 900;
    setDemonstrating(true);

    const animateDemo = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setRotation({
        x: DEFAULT_ANGLE.x - eased * 3,
        y: DEFAULT_ANGLE.y + eased * 18,
      });
      if (progress < 1) {
        animationFrame.current = requestAnimationFrame(animateDemo);
      } else {
        animationFrame.current = null;
        setDemonstrating(false);
      }
    };

    animationFrame.current = requestAnimationFrame(animateDemo);
    return () => {
      if (animationFrame.current) cancelAnimationFrame(animationFrame.current);
      animationFrame.current = null;
    };
  }, []);

  useEffect(() => {
    if (!spinning) return undefined;
    let previousTime = performance.now();
    const rotate = (now) => {
      const elapsed = now - previousTime;
      previousTime = now;
      setRotation((previous) => ({ ...previous, y: previous.y + elapsed * 0.024 }));
      animationFrame.current = requestAnimationFrame(rotate);
    };
    animationFrame.current = requestAnimationFrame(rotate);
    return () => {
      if (animationFrame.current) cancelAnimationFrame(animationFrame.current);
      animationFrame.current = null;
    };
  }, [spinning]);

  const cubeStyle = useMemo(
    () => ({
      "--msb-rotate-x": `${rotation.x}deg`,
      "--msb-rotate-y": `${rotation.y}deg`,
      "--msb-scale": zoom,
    }),
    [rotation, zoom],
  );

  const selectFace = (face) => {
    stopMotion();
    setDragging(false);
    pointer.current = null;
    setRotation({ x: face.x, y: face.y });
    setActiveFace(face.id);
  };

  const reset = () => {
    stopMotion();
    setDragging(false);
    pointer.current = null;
    setRotation(DEFAULT_ANGLE);
    setZoom(1);
    setActiveFace("explore");
  };

  const handlePointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    stopMotion();
    setDragging(true);
    setActiveFace("explore");
    pointer.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
    };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!pointer.current || pointer.current.id !== event.pointerId) return;
    const dx = event.clientX - pointer.current.x;
    const dy = event.clientY - pointer.current.y;
    pointer.current = { ...pointer.current, x: event.clientX, y: event.clientY };
    setRotation((previous) => ({
      x: previous.x - dy * 0.52,
      y: previous.y + dx * 0.52,
    }));
  };

  const handlePointerEnd = (event) => {
    if (pointer.current?.id !== event.pointerId) return;
    pointer.current = null;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleKeyboard = (event) => {
    const increments = {
      ArrowLeft: [0, -15],
      ArrowRight: [0, 15],
      ArrowUp: [-15, 0],
      ArrowDown: [15, 0],
    };
    if (event.key === "Home") {
      event.preventDefault();
      reset();
      return;
    }
    if (!increments[event.key]) return;
    event.preventDefault();
    const [dx, dy] = increments[event.key];
    stopMotion();
    setActiveFace("explore");
    setRotation((previous) => ({ x: previous.x + dx, y: previous.y + dy }));
  };

  // In the Project Kits hero, expose ONLY the box: no second headline,
  // white viewer panel, toolbar, or side labels over the existing artwork.
  if (mode === "hero") {
    return (
      <div
        className="msb-hero-viewer"
        tabIndex={0}
        role="group"
        aria-label="Rotatable MindSpark project kit box. Drag or swipe to rotate, use arrow keys to turn, press Home or double-click to reset."
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onLostPointerCapture={() => { pointer.current = null; setDragging(false); }}
        onKeyDown={handleKeyboard}
        onDoubleClick={reset}
        title="Drag or swipe to rotate the MindSpark kit"
      >
        <div className="msb-perspective">
          <div
            className={`msb-box${dragging ? " is-dragging" : ""}`}
            style={cubeStyle}
            aria-hidden="true"
          >
            {FACES.map((face) => (
              <div className={`msb-face msb-face--${face.id}`} key={face.id}>
                <img src={`${ASSET_ROOT}/${face.file}`} alt="" draggable="false" />
              </div>
            ))}
          </div>
        </div>
        <div
          className="msb-hero-interaction"
          onPointerDown={(event) => event.stopPropagation()}
        >
          <span className="msb-hero-hint">
            <span aria-hidden="true">↔</span> Drag to rotate <b>•</b> Swipe on mobile
          </span>
          <div className="msb-hero-controls" aria-label="3D box controls">
            <button
              type="button"
              className={`msb-hero-control${spinning ? " is-on" : ""}`}
              onClick={() => {
                setDemonstrating(false);
                setSpinning((previous) => !previous);
                setActiveFace("explore");
              }}
              aria-pressed={spinning}
            >
              <span aria-hidden="true">{spinning ? "Ⅱ" : "↻"}</span>
              {spinning ? "Pause" : "Auto Rotate"}
            </button>
            <button type="button" className="msb-hero-control" onClick={reset}>
              <span aria-hidden="true">↺</span>
              Reset View
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="msb-section" aria-labelledby="msb-heading">
      <div className="msb-wrap">
        <div className="msb-intro">
          <span className="msb-eyebrow">MINDSPARK PROJECT KITS</span>
          <h2 id="msb-heading">
            Explore the kit <span>from every angle.</span>
          </h2>
          <p>
            Take a closer look at our MindSpark EduTech project kit box.
            Drag to rotate it, choose a side, or use the zoom controls to
            explore the packaging.
          </p>
          <div className="msb-highlights" aria-label="Viewer features">
            <span><span className="msb-highlight-dot" /> 360° rotation</span>
            <span><span className="msb-highlight-dot" /> Mouse &amp; touch</span>
            <span><span className="msb-highlight-dot" /> Six-sided view</span>
          </div>
          <p className="msb-note">
            Digital packaging preview based on product photos. The QR and
            top-label faces are recreated from the supplied reference artwork.
          </p>
        </div>

        <div className="msb-viewer">
          <div className="msb-viewer-top">
            <div className="msb-viewer-title">
              <span className="msb-live-dot" /> 360° PRODUCT VIEW
            </div>
            <button className="msb-reset" type="button" onClick={reset}>
              Reset view
            </button>
          </div>

          <div
            className="msb-stage"
            tabIndex={0}
            role="group"
            aria-label="3D MindSpark box. Drag to rotate or use arrow keys. Press Home to reset."
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onLostPointerCapture={() => { pointer.current = null; setDragging(false); }}
            onKeyDown={handleKeyboard}
          >
            <div className="msb-floor" aria-hidden="true" />
            <div className="msb-perspective">
              <div
                className={`msb-box${dragging ? " is-dragging" : ""}${spinning || demonstrating ? " is-animating" : ""}`}
                style={cubeStyle}
                aria-hidden="true"
              >
                {FACES.map((face) => (
                  <div className={`msb-face msb-face--${face.id}`} key={face.id}>
                    <img src={`${ASSET_ROOT}/${face.file}`} alt="" draggable="false" />
                  </div>
                ))}
              </div>
            </div>
            <span className="msb-drag-hint" aria-hidden="true">↔ Drag or swipe to rotate</span>
          </div>

          <div className="msb-toolbar">
            <div className="msb-face-controls" aria-label="Show a side of the box">
              {FACES.map((face) => (
                <button
                  type="button"
                  key={face.id}
                  className={`msb-face-button${activeFace === face.id ? " is-active" : ""}`}
                  onClick={() => selectFace(face)}
                  aria-pressed={activeFace === face.id}
                >
                  {face.name}
                </button>
              ))}
            </div>
            <div className="msb-view-options">
              <div className="msb-zoom-controls" aria-label="Zoom controls">
                <button
                  type="button"
                  aria-label="Zoom out"
                  title="Zoom out"
                  onClick={() => setZoom((previous) => clamp(Number((previous - 0.1).toFixed(2)), 0.75, 1.25))}
                >−</button>
                <span>{Math.round(zoom * 100)}%</span>
                <button
                  type="button"
                  aria-label="Zoom in"
                  title="Zoom in"
                  onClick={() => setZoom((previous) => clamp(Number((previous + 0.1).toFixed(2)), 0.75, 1.25))}
                >+</button>
              </div>
              <button
                type="button"
                className={`msb-auto-button${spinning ? " is-on" : ""}`}
                onClick={() => { setDemonstrating(false); setSpinning((previous) => !previous); setActiveFace("explore"); }}
                aria-pressed={spinning}
              >
                {spinning ? "Pause" : "Auto Rotate"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
