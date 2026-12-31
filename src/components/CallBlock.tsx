import light from "@/assets/light.webp";
import { CALENDLY_URL, EMAIL, WHATSAPP_URL } from "@/lib/site";

const usual = "The call is free and takes 30 minutes. No pitch, just a real conversation.";

/** The dark closing block on the inner pages. */
const CallBlock = ({ title, text = usual }: { title: string; text?: string }) => (
  <section className="hm-call" data-tone="dark">
    <img className="hm-call-light" src={light} alt="" width={2400} height={730} loading="lazy" />
    <h2>{title}</h2>
    <div>
      <p>{text}</p>
      <div className="hm-actions">
        <a className="hm-button" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Book a free call</a>
        <a className="hm-quiet" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
        <a className="hm-quiet" href={`mailto:${EMAIL}`}>Email us</a>
      </div>
      <p className="hm-small">We reply within 1 working day.</p>
    </div>
  </section>
);

export default CallBlock;
