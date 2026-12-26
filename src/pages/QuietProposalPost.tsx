import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import ArticleLayout from "@/components/ArticleLayout";

const Message = ({ subject, children }: { subject: string; children: ReactNode }) => (
  <figure className="mb-6 rounded-xl border border-border bg-card overflow-hidden">
    <figcaption className="px-5 py-3 border-b border-border text-base">
      <span className="text-muted-foreground">Subject: </span>
      <span className="font-semibold">{subject}</span>
    </figcaption>
    <div className="px-5 pt-5 text-base">{children}</div>
  </figure>
);

const QuietProposalPost = () => (
  <ArticleLayout
    metaTitle="What to Write When a Proposal Goes Quiet | iResolve Global"
    description="Three short follow-up messages for IT firms to send when a buyer stops answering after a proposal, when to send each one, and how to avoid the silence next time."
    path="/blog/when-a-proposal-goes-quiet"
    back={{ label: "All articles", href: "/blog" }}
    title="What to write when a proposal goes quiet"
    intro="Three short messages for IT firms, when to send each one, and how to avoid the silence next time."
    note="26 December 2026. For owners and sales teams at IT firms."
    callTitle="Have a proposal that went quiet?"
    callText="Bring it to a free 30-minute call. We'll look at where the follow-up stopped and what you could automate."
  >
    <p>You had a good call. You spent two days on the proposal and sent it. Then nothing.</p>
    <p>
      Silence is not always a no. The buyer may be waiting for a budget, stuck on one question, or busy with something urgent. You can't tell from the outside, so your follow-up should make it easy to tell you.
    </p>

    <h2>Why "just checking in" doesn't work</h2>
    <p>
      It asks the buyer to do all the work. They must open the proposal again, remember where they stopped and decide what to say. A better message does one of three things: it answers a likely question, offers a smaller step, or makes it easy to say no.
    </p>

    <h2>Message 1: ask about one part</h2>
    <p>Send it about three working days after the proposal. Pick the part that buyers usually ask about, such as scope, timing or price.</p>
    <Message subject="The migration weekend in our proposal">
      <p>Hi Emma,</p>
      <p>
        One part of the proposal often raises questions: the weekend when we move your systems. We planned it for Saturday so your team can test on Sunday.
      </p>
      <p>Would that work for you, or is there a better time?</p>
      <p>James</p>
    </Message>
    <p>The question is small and easy to answer. The reply tells you if the project is still alive.</p>

    <h2>Message 2: offer a smaller first step</h2>
    <p>Send it about a week later. A large project may need approval from several people. A small one may not.</p>
    <Message subject="A smaller way to start">
      <p>Hi Emma,</p>
      <p>
        If the full project is too much to approve right now, we could start with the server review only. It takes one week, and you keep the report whether or not you continue with us.
      </p>
      <p>Should I send a one-page version for that?</p>
      <p>James</p>
    </Message>
    <p>Only offer a step that is useful by itself, and that you are happy to deliver at that price.</p>

    <h2>Message 3: make it easy to say no</h2>
    <p>Send it about two weeks after the second message, if you still have no answer.</p>
    <Message subject="Should I close this for now?">
      <p>Hi Emma,</p>
      <p>I haven't heard back, so I'll close this proposal on our side on Friday. That is no problem at all.</p>
      <p>If it is only a question of timing, reply with a month and I'll contact you then.</p>
      <p>James</p>
    </Message>
    <p>Then really close it. If you say Friday and write again on Monday, your next message means less.</p>
    <p className="text-base text-muted-foreground">The names and projects in these messages are invented. Change every detail to match your own proposal.</p>

    <h2>What to leave out</h2>
    <ul>
      <li><strong>A discount nobody asked for.</strong> It tells the buyer that your first price was not real.</li>
      <li><strong>A false deadline.</strong> Give a date only if something really changes on that date.</li>
      <li><strong>Blame.</strong> "I've written to you three times" doesn't help anyone answer.</li>
      <li><strong>Several questions.</strong> One message, one question.</li>
    </ul>

    <h2>Prevent the silence next time</h2>
    <p>The best follow-up starts before you send the proposal. On the last call, ask two things:</p>
    <ol>
      <li>Who else needs to read this before you decide?</li>
      <li>Can we book 20 minutes next week to go through it together?</li>
    </ol>
    <p>If the review call is already in the calendar, you have a reason to talk, and nobody needs to chase.</p>

    <h2>Never lose track of one</h2>
    <p>These messages only help if someone remembers to send them. Keep a list of open proposals with four columns:</p>
    <ul>
      <li>Client and proposal</li>
      <li>Date sent</li>
      <li>Next message and its date</li>
      <li>The person who will send it</li>
    </ul>
    <p>Look at it every Monday. Every open proposal needs a next date or a decision to close it.</p>
    <p>
      If the list is long and dates get missed, software can watch the dates and prepare the drafts, while a person still approves each message.{" "}
      <Link to="/it-firms" className="text-accent font-semibold hover:underline">See how that works for IT firms</Link>.
    </p>
  </ArticleLayout>
);

export default QuietProposalPost;
