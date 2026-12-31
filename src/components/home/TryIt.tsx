import { useEffect, useState } from "react";

const examples = [
  {
    trade: "IT consulting",
    from: "Emma Clarke",
    ask: "Can you quote for moving our office servers to the cloud? We are about 40 people.",
    reply: "Hi Emma, thanks for asking. To quote for 40 people I need two things: which systems run on the servers today, and when you would like to move. Would a 20-minute call this week suit you?",
    chase: "Hi Emma, did you find out which systems run on your servers? I can start the quote as soon as I know.",
  },
  {
    trade: "Dental clinic",
    from: "Daniel Hughes",
    ask: "One of my fillings broke. Do you have an appointment this week?",
    reply: "Hi Daniel, sorry to hear that. Are you in pain at the moment? Please tell me which days suit you this week, and I'll check them with the dentist.",
    chase: "Hi Daniel, do you still need an appointment for your filling? Tell me which days suit you.",
  },
  {
    trade: "Interior design",
    from: "Grace Bennett",
    ask: "What would a new kitchen cost? The room is 4 by 3 metres.",
    reply: "Hi Grace, thank you for the measurements. The price depends mostly on the cabinets and the worktop. Could you send two photos of the room and a rough budget? Then I can prepare a first estimate.",
    chase: "Hi Grace, are you still planning the new kitchen? Two photos of the room are enough for a first estimate.",
  },
  {
    trade: "Training company",
    from: "Oliver Price",
    ask: "Do you run Excel training for a team of 12?",
    reply: "Hi Oliver, yes, I can plan a session for 12 people. What should the team be able to do afterwards, and would you prefer it online or at your office?",
    chase: "Hi Oliver, shall I plan the Excel training for your 12 people? I only need to know if it's online or at your office.",
  },
];

type Stage = "draft" | "sent" | "chase" | "done";

const TryIt = () => {
  const [pick, setPick] = useState(0);
  const [stage, setStage] = useState<Stage>("draft");
  const [typed, setTyped] = useState(examples[0].reply.length);
  const example = examples[pick];

  useEffect(() => {
    if (stage !== "draft") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(example.reply.length);
      return;
    }
    const timer = setInterval(() => setTyped((n) => Math.min(example.reply.length, n + 3)), 24);
    return () => clearInterval(timer);
  }, [stage, example]);

  const start = (index = pick) => {
    setPick(index);
    setTyped(0);
    setStage("draft");
  };
  const written = typed >= example.reply.length;
  const log = {
    draft: written ? "Waiting for your approval" : "Writing the reply",
    sent: "Answered, waiting for the buyer",
    chase: "Follow-up waiting for your approval",
    done: "Buyer said yes, reminders stopped",
  }[stage];

  return (
    <section id="example" className="hm-try" data-tone="dark" aria-labelledby="try-title">
      <div className="hm-try-head">
        <h2 id="try-title">See it answer for your business</h2>
        <p>Choose a business, then approve the draft. This is an example with invented people, and nothing is sent.</p>
      </div>

      <div className="hm-console">
        <div className="hm-trades" role="group" aria-label="Business">
          {examples.map((e, i) => (
            <button key={e.trade} type="button" aria-pressed={i === pick} onClick={() => start(i)}>
              <strong>{e.trade}</strong>
              <span>{e.from}</span>
            </button>
          ))}
        </div>

        <div className="hm-thread">
          <p className="hm-status" role="status" data-open={stage !== "done" ? "" : undefined}>{log}</p>
          <div className="hm-msg">
            <h3>{example.from}</h3>
            <p>{example.ask}</p>
          </div>
          <div className="hm-msg hm-ours">
            <h3>{stage === "draft" ? "Draft for you" : "Your reply"}</h3>
            <p aria-hidden={!written}>{example.reply.slice(0, stage === "draft" ? typed : undefined)}</p>
            {stage === "draft" && <button type="button" className="hm-button" disabled={!written} onClick={() => setStage("sent")}>Approve reply</button>}
          </div>
          {stage === "sent" && (
            <div className="hm-choices">
              <p>What does {example.from.split(" ")[0]} do next?</p>
              <button type="button" className="hm-button hm-line" onClick={() => setStage("chase")}>Stays silent</button>
              <button type="button" className="hm-button hm-line" onClick={() => setStage("done")}>Says yes</button>
            </div>
          )}
          {stage === "chase" && (
            <div className="hm-msg hm-ours">
              <h3>Three days later, next draft</h3>
              <p>{example.chase}</p>
              <button type="button" className="hm-button" onClick={() => setStage("done")}>Approve follow-up</button>
            </div>
          )}
          {stage === "done" && (
            <div className="hm-msg">
              <h3>{example.from}</h3>
              <p>Yes, let's do it.</p>
              <button type="button" className="hm-quiet" onClick={() => start()}>Start again</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TryIt;
