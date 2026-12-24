/** Clients that agreed to be named. Add a company only after it says yes in writing. */
const clients = [
  "0xMetaLabs",
  "Cerebral Alphatech",
  "O2b Technologies",
  "Brickslane",
  "Krishna Enterprises",
  "TLB",
  "Salesgear.io",
  "Sciqus",
];

const ClientList = () => (
  <section aria-labelledby="clients-title" className="py-14">
    <div className="container mx-auto px-4 lg:px-8">
      <h2 id="clients-title" className="text-center text-muted-foreground mb-8">Companies we have worked with</h2>
      <ul className="grid grid-cols-2 md:grid-cols-4 gap-px max-w-5xl mx-auto rounded-2xl overflow-hidden border border-border bg-border">
        {clients.map((name) => (
          <li key={name} className="flex items-center justify-center text-center min-h-20 px-3 bg-card font-heading font-semibold md:text-lg">
            {name}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default ClientList;
