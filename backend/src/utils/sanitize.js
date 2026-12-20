const sanitizeHtml = require("sanitize-html");

const cleanHtml = (html) =>
  sanitizeHtml(html, {
    allowedTags: [
      "p",
      "br",
      "strong",
      "em",
      "u",
      "s",
      "h2",
      "h3",
      "ul",
      "li",
      "ol",
      "blockquote",
      "pre",
      "code",
      "a",
      "hr",
      "sup",
      "sub",
      "i",
    ],
    allowedAttributes: {
      a: ["href", "title", "target", "rel"],
    },
    allowedSchemes: ["http", "https", "mailto"],
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", {
        rel: "noopener noreferrer",
        target: "_blank",
      }),
    },
  });

const toPlainText = (html) =>
  sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;/g, "")
    .trim();

module.exports = { cleanHtml, toPlainText };
