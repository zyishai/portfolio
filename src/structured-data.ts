import type { CollectionEntry } from "astro:content";
import { site } from "./site";

const siteUrl = `${import.meta.env.SITE}/`;

const person = {
  "@type": "Person",
  "@id": `${siteUrl}#person`,
  name: site.name,
  url: siteUrl,
  jobTitle: "Software engineer",
  description: site.intro,
  sameAs: site.links.map(({ url }) => url),
};

export const profileData = {
  "@graph": [
    { "@type": "WebSite", name: site.name, url: siteUrl },
    { "@type": "ProfilePage", url: siteUrl, mainEntity: person },
  ],
};

export const projectData = ({ id, data }: CollectionEntry<"projects">) => ({
  "@type": "SoftwareApplication",
  name: id,
  description: data.description,
  url: `${siteUrl}projects/${id}/`,
  applicationCategory: data.category,
  softwareVersion: data.version,
  offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
  author: person,
  sameAs: data.repository,
});
