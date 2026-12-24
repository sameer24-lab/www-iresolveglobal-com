import { Link } from "react-router-dom";
import ArticleLayout from "@/components/ArticleLayout";

const AccountIntentStudy = () => (
  <ArticleLayout
    metaTitle="Case Study: An AI Agent That Ranks Sales Accounts | iResolve Global"
    description="How our founder built an AI agent for a multinational IT consulting firm that scores accounts by buying intent, explains each score and drafts outreach."
    path="/case-studies/account-intent-agent"
    back={{ label: "All case studies", href: "/case-studies" }}
    title="An AI agent that shows sales which accounts to look at first"
    intro="Our founder built it for a multinational IT consulting firm. It scores accounts, explains each score and drafts the first message."
    note="This is a story about what was built. We have no measured sales results to share."
    callTitle="Do you have too many accounts and too little time?"
    callText="Tell us how your team chooses who to call. In 30 minutes, we'll map the steps and tell you if an agent like this would help."
  >
    <h2>The problem</h2>
    <p>
      The firm's marketing and sales teams work with a long list of companies. Useful signs are spread across the CRM, company filings and trade news. Checking every account by hand takes more time than a team has.
    </p>

    <h2>What the agent does</h2>
    <ol>
      <li><strong>Collects.</strong> It reads company records from HubSpot and looks for public signs, such as trade news.</li>
      <li><strong>Scores.</strong> It gives each account one score for buying intent and one for fit.</li>
      <li><strong>Explains.</strong> It shows why an account got its score, so a salesperson can check it.</li>
      <li><strong>Alerts.</strong> It tells the team when an account has both strong intent and good fit.</li>
      <li><strong>Drafts.</strong> It prepares an outreach message. A person decides whether to send it.</li>
    </ol>

    <h2>Choices that matter</h2>
    <ul>
      <li><strong>Fit counts, not only news.</strong> Big news at the wrong company does not create an alert.</li>
      <li><strong>The score follows fixed rules.</strong> AI helps judge each sign, and tested rules calculate the final number.</li>
      <li><strong>Old signs count less.</strong> A recent change matters more than an old one.</li>
      <li><strong>Nothing goes out automatically.</strong> Every message to a buyer stays a draft until a person acts.</li>
      <li><strong>Each run is recorded.</strong> The team can see what ran and how much AI it used.</li>
    </ul>

    <h2>What a firm needs</h2>
    <p>
      This version works with HubSpot and sends alerts by email and Microsoft Teams. The firm's IT team should approve it first, because contact data and public news go to an AI provider for analysis.
    </p>

    <h2>What we would check next</h2>
    <p>
      A score is only useful if it matches real deals. Each firm should compare the scores with deals it won and lost, then adjust the weights. We say this before any project starts.
    </p>
    <p>
      Want to try the idea without any software?{" "}
      <Link to="/blog/which-accounts-to-call-first" className="text-accent font-semibold hover:underline">Read our simple scoring method</Link>.
    </p>
  </ArticleLayout>
);

export default AccountIntentStudy;
