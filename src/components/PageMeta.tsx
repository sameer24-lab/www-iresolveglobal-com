import { useEffect } from "react";
import { SITE_URL } from "@/lib/site";

interface Props {
  title: string;
  description: string;
  path: string;
}

const setTag = (selector: string, attribute: string, value: string, create: () => HTMLElement) => {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attribute, value);
};

/** Sets the browser title, description and main address (canonical link) for each page. */
const PageMeta = ({ title, description, path }: Props) => {
  useEffect(() => {
    document.title = title;
    setTag('meta[name="description"]', "content", description, () => {
      const meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      return meta;
    });
    setTag('link[rel="canonical"]', "href", `${SITE_URL}${path}`, () => {
      const link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      return link;
    });
  }, [title, description, path]);

  return null;
};

export default PageMeta;
