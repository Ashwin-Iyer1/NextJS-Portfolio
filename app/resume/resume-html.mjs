import { parse, serialize } from "parse5";
import sanitizeHtml from "sanitize-html";

export const RESUME_HTML_URL =
  "https://ashwin-iyer1.github.io/resume/docs/index.html";

function* walkHtml(root) {
  const pending = [root];
  while (pending.length > 0) {
    const node = pending.pop();
    yield node;
    const children = node.childNodes ?? [];
    for (let index = children.length - 1; index >= 0; index--) {
      pending.push(children[index]);
    }
  }
}

function resolveLink(tagName, attribs) {
  if ("href" in attribs) {
    try {
      attribs.href = new URL(attribs.href, RESUME_HTML_URL).href;
    } catch {
      delete attribs.href;
    }
  }
  return { tagName, attribs };
}

export function extractResumeHtml(html) {
  const resume = walkHtml(parse(html)).find(
    (node) => node.tagName === "main" &&
      node.attrs.some(({ name, value }) => name === "id" && value === "resume"),
  );

  if (
    !resume ||
    !walkHtml(resume).some((node) => node.tagName === "section") ||
    !walkHtml(resume).some((node) => node.nodeName === "#text" && node.value.trim().length > 0)
  ) {
    throw new Error("The source page does not contain the expected resume.");
  }

  // Import content, not the source document's styles, scripts, or page chrome.
  // Keep only the two layout hooks used by our scoped resume styles.
  return sanitizeHtml(serialize(resume), {
    allowedTags: [
      "header", "section", "article", "div", "h2", "h3", "h4",
      "p", "ul", "ol", "li", "strong", "em", "b", "i", "span", "a", "br",
    ],
    allowedAttributes: {
      a: ["href", "title"],
    },
    allowedClasses: {
      div: ["entry-heading"],
      p: ["date"],
      span: ["date"],
    },
    allowedSchemes: ["https", "http", "mailto", "tel"],
    allowProtocolRelative: false,
    // Resolve links against the source and nest headings under the portfolio's h1.
    transformTags: { a: resolveLink, h1: "h2", h2: "h3", h3: "h4" },
  });
}
