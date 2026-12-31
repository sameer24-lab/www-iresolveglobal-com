import { clients } from "@/lib/clients";

/** Names only: no logos, quotes or results. */
const ClientList = () => (
  <div className="hm-clients">
    <h3>Companies we have worked with</h3>
    <ul>{clients.map((name) => <li key={name}>{name}</li>)}</ul>
  </div>
);

export default ClientList;
