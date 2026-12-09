import { describe, expect, it } from "vitest";

import { generateSchema } from "./schema-generator";

const organization = { name: "Acme Studio", url: "https://acme.example", email: "hello@acme.example" };
const localBusiness = {
  name: "Northside Coffee",
  businessType: "CafeOrCoffeeShop",
  streetAddress: "123 Main Street",
  addressLocality: "Springfield",
  addressCountry: "US",
  latitude: "39.7817",
  longitude: "-89.6501",
};
const product = {
  name: "Canvas Backpack",
  currency: "USD",
  price: "79.50",
  availability: "https://schema.org/InStock",
};
const article = {
  headline: "A practical guide to structured data",
  authorName: "Jordan Lee",
  publisherName: "Acme Media",
  publisherLogo: "https://acme.example/logo.png",
  datePublished: "2026-12-01",
  dateModified: "2026-12-09",
};
const website = {
  name: "Acme",
  url: "https://acme.example",
  searchActionTarget: "https://acme.example/search?q={search_term_string}",
};

describe("SchemaCraft JSON-LD generation", () => {
  it("requires Organization name and website URL", () => {
    const result = generateSchema("Organization", {});
    expect(result.isValid).toBe(false);
    expect(result.errors["name"]).toBe("Name is required.");
    expect(result.errors["url"]).toBe("Website URL is required.");
    expect(JSON.parse(result.json)).toEqual({ "@context": "https://schema.org", "@type": "Organization" });
  });

  it("rejects invalid URLs and email addresses", () => {
    const result = generateSchema("Organization", { name: "Acme", url: "acme.example", email: "not-an-email" });
    expect(result.errors["url"]).toContain("complete URL");
    expect(result.errors["email"]).toBe("Enter a valid email address.");
  });

  it("omits empty optional Organization fields", () => {
    const result = generateSchema("Organization", organization);
    expect(result.isValid).toBe(true);
    expect(result.data).not.toHaveProperty("description");
    expect(result.data).toMatchObject({ name: "Acme Studio", url: "https://acme.example" });
  });

  it("creates a nested LocalBusiness address and numeric geo coordinates", () => {
    const result = generateSchema("LocalBusiness", localBusiness);
    expect(result.isValid).toBe(true);
    expect(result.data).toMatchObject({
      "@type": "CafeOrCoffeeShop",
      address: { "@type": "PostalAddress", streetAddress: "123 Main Street", addressCountry: "US" },
      geo: { "@type": "GeoCoordinates", latitude: 39.7817, longitude: -89.6501 },
    });
  });

  it("requires both LocalBusiness coordinates when either is entered", () => {
    const result = generateSchema("LocalBusiness", { ...localBusiness, longitude: "" });
    expect(result.errors["longitude"]).toBe("Longitude is required when latitude is provided.");
  });

  it("creates a Product offer with a numeric price and availability", () => {
    const result = generateSchema("Product", product);
    expect(result.isValid).toBe(true);
    expect(result.data).toMatchObject({
      offers: { "@type": "Offer", price: 79.5, priceCurrency: "USD", availability: "https://schema.org/InStock" },
    });
  });

  it("creates Article author and publisher entities", () => {
    const result = generateSchema("Article", article);
    expect(result.isValid).toBe(true);
    expect(result.data).toMatchObject({
      author: { "@type": "Person", name: "Jordan Lee" },
      publisher: { "@type": "Organization", name: "Acme Media", logo: { "@type": "ImageObject", url: "https://acme.example/logo.png" } },
    });
  });

  it("rejects an Article modification date before its publication date", () => {
    const result = generateSchema("Article", { ...article, dateModified: "2026-11-30" });
    expect(result.errors["dateModified"]).toBe("Date modified cannot be earlier than date published.");
  });

  it("numbers BreadcrumbList items in their displayed order", () => {
    const result = generateSchema("BreadcrumbList", {}, [
      { id: 1, name: "Home", item: "https://acme.example" },
      { id: 2, name: "Guides", item: "https://acme.example/guides" },
      { id: 3, name: "Schema", item: "https://acme.example/guides/schema" },
    ]);
    expect(result.isValid).toBe(true);
    expect(result.data).toMatchObject({
      itemListElement: [
        { position: 1, name: "Home" },
        { position: 2, name: "Guides" },
        { position: 3, name: "Schema" },
      ],
    });
  });

  it("requires at least two complete breadcrumbs", () => {
    const result = generateSchema("BreadcrumbList", {}, [{ id: 1, name: "", item: "invalid" }]);
    expect(result.errors["breadcrumbs"]).toBe("Add at least two breadcrumb items.");
    expect(result.errors["breadcrumb-1-name"]).toBe("Page 1 name is required.");
    expect(result.errors["breadcrumb-1-item"]).toContain("complete");
  });

  it("creates a WebSite SearchAction from a valid URL template", () => {
    const result = generateSchema("WebSite", website);
    expect(result.isValid).toBe(true);
    expect(result.data).toMatchObject({
      potentialAction: {
        "@type": "SearchAction",
        target: { urlTemplate: "https://acme.example/search?q={search_term_string}" },
        "query-input": "required name=search_term_string",
      },
    });
  });

  it("creates Person employment and social profile data", () => {
    const result = generateSchema("Person", {
      name: "Jordan Lee",
      worksFor: "Acme Studio",
      sameAs: "https://linkedin.example/in/jordan\nhttps://github.example/jordan",
    });
    expect(result.isValid).toBe(true);
    expect(result.data).toMatchObject({
      worksFor: { "@type": "Organization", name: "Acme Studio" },
      sameAs: ["https://linkedin.example/in/jordan", "https://github.example/jordan"],
    });
  });

  it("safely serializes quotes and special characters as valid JSON", () => {
    const result = generateSchema("Organization", { ...organization, name: 'Acme "Research" <Studio>' });
    expect(result.isValid).toBe(true);
    expect(JSON.parse(result.json)).toMatchObject({ name: 'Acme "Research" <Studio>' });
  });
});
