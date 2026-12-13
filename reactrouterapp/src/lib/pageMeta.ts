import type { MetaDescriptor } from "react-router";

type Page = {
    title: string;
    description?: string;
    url: string;
    date?: string;
    authors?: string[];
};

export function pageMeta({ title, description, url, date, authors }: Page): MetaDescriptor[] {
    const canonical = new URL(url, "https://petrzakopal.com").href;
    const image = "https://petrzakopal.com/assets/images/seo/og-image.png";
    const tags: MetaDescriptor[] = [
        { title },
        { tagName: "link", rel: "canonical", href: canonical },
        { property: "og:title", content: title },
        { property: "og:url", content: canonical },
        { property: "og:site_name", content: "Petr Zakopal" },
        { property: "og:type", content: date ? "article" : "website" },
        { property: "og:locale", content: date ? "en_GB" : "cs_CZ" },
        { property: "og:image", content: image },
        { property: "og:image:width", content: "1686" },
        { property: "og:image:height", content: "882" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:creator", content: "@petr_zakopal" },
        { name: "twitter:image", content: image },
    ];
    if (description) {
        tags.push(
            { name: "description", content: description },
            { property: "og:description", content: description },
            { name: "twitter:description", content: description },
        );
    }
    if (date) {
        tags.push({ property: "article:published_time", content: date });
        for (const author of authors ?? []) {
            tags.push({ property: "article:author", content: author });
        }
    }
    return tags;
}
