import { Link } from "react-router-dom";
import ArticleLayout from "@/components/ArticleLayout";

const tasks = [
  { name: "Reply to new enquiries", times: 15, minutes: 12, checks: "Yes, yes, yes", verdict: "Start here" },
  { name: "Copy invoice details into accounts", times: 20, minutes: 6, checks: "Yes, yes, yes", verdict: "Second" },
  { name: "Prepare custom quotes", times: 4, minutes: 60, checks: "No, yes, yes", verdict: "Later" },
  { name: "Answer complaints", times: 3, minutes: 30, checks: "No, yes, no", verdict: "Keep with a person" },
];

const FirstAutomationPost = () => (
  <ArticleLayout
    metaTitle="Which Task Should a Small Company Automate First? | iResolve Global"
    description="A simple way for small companies to choose their first automation: count the time, ask three questions, and test the steps by hand before you build."
    path="/blog/what-to-automate-first"
    back={{ label: "All articles", href: "/blog" }}
    title="Which task should a small company automate first?"
    intro="Count the time, ask three questions, and test the steps by hand before you pay for anything."
    note="26 December 2026. For owners and managers of small companies."
    callTitle="Not sure which task to pick?"
    callText="Bring your list to a free 30-minute call. We'll go through it with you and tell you if automation makes sense."
  >
    <p>
      Many companies start with the tool. They see a good demo, buy it, and then look for something to do with it. It is safer to start with the work: find one task that takes real time every week and follows the same steps.
    </p>

    <h2>Step 1: write down what repeats</h2>
    <p>
      For one week, ask everyone to note each task they do more than twice. They need only three things: the task, how many times they did it, and how many minutes it took.
    </p>
    <p>Don't guess at the end of the week. Small jobs are easy to forget, and they are often the ones you are looking for.</p>

    <h2>Step 2: count the time</h2>
    <p>Multiply the number of times by the minutes. Fifteen replies a week at 12 minutes each is 180 minutes, or 3 hours.</p>

    <h2>Step 3: ask three questions</h2>
    <ol>
      <li><strong>Are the steps the same each time?</strong> If two people do it in different ways, agree on one way first.</li>
      <li><strong>Is the information already digital?</strong> Email, forms and spreadsheets are ready to use. Paper and phone calls need extra work.</li>
      <li><strong>Can a person catch a mistake before it does harm?</strong> A draft can be checked. A message that has already gone out can't be taken back.</li>
    </ol>
    <p>Three times yes means the task is a good candidate. Here is an example for an invented company:</p>

    <div className="overflow-x-auto mb-5" role="region" aria-label="Example task list" tabIndex={0}>
      <table className="w-full text-sm md:text-base text-left">
        <thead>
          <tr className="border-b border-border">
            <th scope="col" className="py-3 pr-3 md:pr-4">Task</th>
            <th scope="col" className="py-3 pr-3 md:pr-4">Hours a week</th>
            <th scope="col" className="py-3 pr-3 md:pr-4">Three answers</th>
            <th scope="col" className="py-3">Decision</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((t) => (
            <tr key={t.name} className="border-b border-border align-top">
              <th scope="row" className="py-3 pr-3 md:pr-4 font-normal">
                <span className="font-semibold block">{t.name}</span>
                <span className="text-sm text-muted-foreground">{t.times} times, {t.minutes} minutes each</span>
              </th>
              <td className="py-3 pr-3 md:pr-4">{(t.times * t.minutes) / 60}</td>
              <td className="py-3 pr-3 md:pr-4">{t.checks}</td>
              <td className="py-3 font-semibold">{t.verdict}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <p>
      Custom quotes take the most time, but every quote is different. Replies to enquiries take less time and follow the same steps, so they come first. The biggest task is not always the best one to start with.
    </p>

    <h2>Step 4: do it by hand from a checklist</h2>
    <p>
      Write the steps on one page and give it to someone who doesn't normally do the task. Where they stop to ask a question, a step is missing. Fix the page until they can finish alone.
    </p>
    <p>This costs nothing, and it often shows steps that you can remove completely.</p>

    <h2>Step 5: check if it is worth the money</h2>
    <p>
      Three hours a week is about 13 hours a month. Don't expect to save all of it, because someone still needs to check the results. If you save half, that is about 6.5 hours a month. Multiply that by what an hour costs you, and compare it with the price to build and run the automation.
    </p>
    <p>
      Time is not the only gain. A faster reply to a new customer may matter more than the hours. Write down your reply time today, so you can compare it later.
    </p>

    <h2>What to leave with people</h2>
    <ul>
      <li>Complaints and difficult conversations</li>
      <li>Decisions about hiring, credit, health or legal matters</li>
      <li>Tasks you do only a few times a year</li>
      <li>Any process that is still changing every month</li>
    </ul>

    <h2>Start with one</h2>
    <p>
      Automate one task, use it for a month and compare the numbers. If it helps, take the next one on your list. If it doesn't, you have learned that at a small cost.
    </p>
    <p>
      If new enquiries are at the top of your list too,{" "}
      <Link to="/it-firms" className="text-accent font-semibold hover:underline">see how we automate follow-up for IT firms</Link>.
    </p>
  </ArticleLayout>
);

export default FirstAutomationPost;
