import { useEffect, useRef, useState } from "react";
import { CALENDLY_URL } from "@/lib/site";
import type { GlobeScene } from "./globe-scene";
import globeWide from "@/assets/globe-wide.webp";
import globePhone from "@/assets/globe-phone.webp";
import globeCut from "@/assets/globe.webp";

const parts = [
  { title: "Someone asks.", text: "A new enquiry comes in. It goes into your CRM or spreadsheet automatically." },
  { title: "You hear about it.", text: "You see who asked, what they want and what is still open." },
  { title: "A reply is written.", text: "AI drafts it from the details of that enquiry. You edit, approve or reject it." },
  { title: "It follows up.", text: "No answer from the buyer? The next message is prepared, until they say yes or no." },
  { title: "It sits on your tools.", text: "Your inbox, your CRM, your spreadsheet. Nothing is sent without a person saying yes." },
];
/** Scroll points where each part takes over. They match the camera in globe-scene.js. */
const STARTS = [0.2, 0.355, 0.495, 0.635, 0.765];
const END = 0.9;

const canMove = () => {
  // A phone held sideways is too low for the scene, so it gets the plain version too.
  if (window.matchMedia("(prefers-reduced-motion: reduce), (max-height: 480px)").matches) return false;
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
};

const Actions = () => (
  <div className="hm-actions">
    <a className="hm-button" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Book a free call</a>
    <a className="hm-quiet" href="#example">See it work</a>
  </div>
);

const Pitch = () => (
  <p className="hm-pitch">We build AI automation that drafts your replies, follows up on open quotes and takes over repetitive work, inside the tools you already use.</p>
);

const GlobeStage = () => {
  const stage = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const globe = useRef<GlobeScene | null>(null);
  const [moving, setMoving] = useState(canMove);
  const [ready, setReady] = useState(false);
  const [step, setStep] = useState(-1);

  useEffect(() => {
    if (!moving) return;
    let gone = false;
    const el = stage.current!;
    const onScroll = () => {
      const box = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -box.top / (box.height - window.innerHeight)));
      el.style.setProperty("--p", p.toFixed(4));
      globe.current?.setProgress(p);
      setStep(p >= END ? parts.length : STARTS.filter((s) => p >= s).length - 1);
    };
    const onResize = () => {
      onScroll();
      // The light flows between the headline and the words below it, never over them.
      const head = el.querySelector<HTMLElement>(".hm-shout")!;
      const words = el.querySelector<HTMLElement>(".hm-side")!;
      globe.current?.setSpace(head.offsetTop + head.offsetHeight, words.offsetTop);
    };
    const onPointer = (e: PointerEvent) =>
      globe.current?.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    import("./globe-scene.js")
      .then(({ createGlobe }) => {
        if (gone) return;
        const scene = createGlobe(canvas.current!);
        globe.current = scene;
        onResize();
        document.fonts.ready.then(() => !gone && onResize());
        // The still picture leaves only after the moving globe has drawn itself.
        return scene.shown.then(() => !gone && setReady(true));
      })
      .catch(() => !gone && setMoving(false));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      gone = true;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
      globe.current?.dispose();
      globe.current = null;
    };
  }, [moving]);

  if (!moving) {
    return (
      <section className="hm-stage hm-still" data-tone="dark">
        <div className="hm-still-open">
          <h1 className="hm-shout">No enquiry left waiting</h1>
          <img src={globeCut} alt="A glass globe with blue bands and a white arrow rising around it" width={1300} height={1000} />
          <div className="hm-side"><Pitch /><Actions /></div>
        </div>
        <ol className="hm-still-parts">
          {parts.map((part) => (
            <li key={part.title}><h2>{part.title}</h2><p>{part.text}</p></li>
          ))}
        </ol>
      </section>
    );
  }

  return (
    <section ref={stage} className="hm-stage" data-tone="dark">
      <div className="hm-pin">
        <h1 className="hm-shout"><span>No enquiry</span> <span>left waiting</span></h1>
        {!ready && (
          <picture>
            <source media="(max-width: 640px), (max-aspect-ratio: 17/20)" srcSet={globePhone} width={780} height={1688} />
            <img className="hm-poster" src={globeWide} alt="" width={2520} height={1575} />
          </picture>
        )}
        <canvas ref={canvas} aria-hidden="true" />
        <div className="hm-side" {...(step >= 0 ? { inert: "" } : {})}>
          <Pitch />
          <Actions />
        </div>
        <ol className="hm-parts" data-open={step >= 0 || undefined}>
          {parts.map((part, i) => (
            <li key={part.title} data-on={step === i || undefined}>
              <h2>{part.title}</h2>
              <p>{part.text}</p>
            </li>
          ))}
          <li data-on={step === parts.length || undefined}>
            <h2>You approve. It keeps going.</h2>
            <p>We build it, test it with you and set it up on your tools.</p>
          </li>
        </ol>
      </div>
    </section>
  );
};

export default GlobeStage;
