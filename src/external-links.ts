import { defineHastPlugin } from "satteri";

/** Makes links in markdown match `ExternalLink.astro`. */
export const externalLinks = defineHastPlugin({
  name: "external-links",
  element: {
    filter: ["a"],
    visit(node, context) {
      if (!String(node.properties.href).startsWith("http")) return;
      context.setProperty(node, "target", "_blank");
      context.setProperty(node, "rel", "noopener");
      context.appendChild(node, {
        type: "element",
        tagName: "span",
        properties: { className: ["sr-only"] },
        children: [{ type: "text", value: "\u00a0(opens in a new tab)" }],
      });
    },
  },
});
