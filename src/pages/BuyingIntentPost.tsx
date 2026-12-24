import { Link } from "react-router-dom";
import ArticleLayout from "@/components/ArticleLayout";

const accounts = [
  { name: "Company A", sign: "New technology head started this month, and they opened your last email", fit: 3, timing: 3, relationship: 1 },
  { name: "Company B", sign: "Right size and industry, but nothing has changed", fit: 3, timing: 0, relationship: 1 },
  { name: "Company C", sign: "Announced a big project, but in an industry you don't serve", fit: 0, timing: 3, relationship: 0 },
];

const BuyingIntentPost = () => (
  <ArticleLayout
    metaTitle="Which Accounts Should Sales Call First? | iResolve Global"
    description="A simple way for IT consulting firms to score buying intent: check fit, timing and relationship, write down the reason, and let a person decide."
    path="/blog/which-accounts-to-call-first"
    back={{ label: "All articles", href: "/blog" }}
    title="Which accounts should sales call first?"
    intro="A simple way for IT consulting firms to spot companies that may be ready to buy, and to explain why."
    note="25 December 2026. For sales and marketing teams at IT firms."
    callTitle="Want help with your account list?"
    callText="Bring ten target accounts to a free 30-minute call. We'll go through how you choose them today and what could be automated."
  >
    <p>
      Many IT firms have a long list of target accounts and a small sales team. Everyone on the list looks possible, so people call the names they know, or start at the top.
    </p>
    <p>
      A better question is: <strong>what changed at this company, and does it matter to us?</strong> A company with a new technology head or a new project may be ready to talk. A company where nothing has changed may not be.
    </p>

    <h2>Look for signs of change</h2>
    <p>These signs are often public, or already in your CRM:</p>
    <ul>
      <li>A new technology, data or operations leader</li>
      <li>A merger, a new office or a new product line</li>
      <li>Job posts for skills you provide</li>
      <li>A published request for proposals</li>
      <li>A reply, a website visit or a meeting with your team</li>
    </ul>
    <p>One sign is not proof. It is a reason to look closer.</p>

    <h2>Score three things</h2>
    <p>Start with a spreadsheet. Give each account 0 to 3 points for each question:</p>
    <ol>
      <li><strong>Fit:</strong> is this the size, industry and place you serve well?</li>
      <li><strong>Timing:</strong> did something important change recently?</li>
      <li><strong>Relationship:</strong> does someone there know you, or has anyone answered you?</li>
    </ol>
    <p>Here is an example with invented companies:</p>
    <div className="overflow-x-auto mb-5" role="region" aria-label="Example scores" tabIndex={0}>
      <table className="w-full text-sm md:text-base text-left">
        <thead>
          <tr className="border-b border-border">
            <th scope="col" className="py-3 pr-2 md:pr-4">Account and sign</th>
            <th scope="col" className="py-3 pr-2 md:pr-4">Fit</th>
            <th scope="col" className="py-3 pr-2 md:pr-4">Timing</th>
            <th scope="col" className="py-3 pr-2 md:pr-4">Relationship</th>
            <th scope="col" className="py-3">Total</th>
          </tr>
        </thead>
        <tbody>
          {accounts.map((a) => (
            <tr key={a.name} className="border-b border-border align-top">
              <th scope="row" className="py-3 pr-2 md:pr-4 font-normal">
                <span className="font-semibold block">{a.name}</span>
                <span className="text-sm text-muted-foreground">{a.sign}</span>
              </th>
              <td className="py-3 pr-2 md:pr-4">{a.fit}</td>
              <td className="py-3 pr-2 md:pr-4">{a.timing}</td>
              <td className="py-3 pr-2 md:pr-4">{a.relationship}</td>
              <td className="py-3 font-bold">{a.fit + a.timing + a.relationship}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <p>
      Company A comes first. Company C has big news, but a zero for fit. Set a simple rule: no call without at least 2 points for fit. News alone should not send your team after the wrong buyer.
    </p>

    <h2>Always write down the reason</h2>
    <p>
      A number alone doesn't help a salesperson start a conversation. Write one sentence next to each score, with the date and the source: "New technology head started on 3 December, from the company's news page."
    </p>
    <p>That sentence does two jobs. It lets the salesperson check the facts, and it gives them something real to talk about.</p>

    <h2>Let old signs fade</h2>
    <p>
      A leader who joined last week matters more than one who joined last year. Review timing scores every month and lower the old ones. Otherwise every account slowly becomes "hot".
    </p>

    <h2>Where AI helps, and where it doesn't</h2>
    <p>Checking news and job posts for hundreds of accounts takes a lot of time. AI can help with that part:</p>
    <ul>
      <li>Collect public signs and keep the source link</li>
      <li>Suggest a score and explain it in one sentence</li>
      <li>Draft a first message for a person to edit</li>
    </ul>
    <p>
      AI can also misread a page or mix up two companies with similar names. So a person should check the source, decide whether to make contact, and approve every message.
    </p>

    <h2>Test it before you trust it</h2>
    <p>
      Take ten deals you won and ten you lost. Score each one using only what you knew before the first call. If the won deals don't score higher, change your questions. Do this before you buy or build any tool.
    </p>

    <h2>Start this week</h2>
    <ol>
      <li>Choose 20 target accounts.</li>
      <li>Score fit, timing and relationship.</li>
      <li>Write one reason and one source for each.</li>
      <li>Contact the top five personally.</li>
    </ol>
    <p>
      If the spreadsheet helps but takes too long to update, that is the moment to automate it. Then make sure every reply gets a follow-up:{" "}
      <Link to="/it-firms" className="text-accent font-semibold hover:underline">see how follow-up automation works for IT firms</Link>.
    </p>
  </ArticleLayout>
);

export default BuyingIntentPost;
