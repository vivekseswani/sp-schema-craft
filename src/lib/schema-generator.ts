import { z } from "zod";

import {
  SCHEMA_DEFINITIONS,
  type BreadcrumbItem,
  type FieldDefinition,
  type SchemaType,
  type SchemaValues,
} from "./schema-definitions";

function isHttpUrl(value: string): boolean {
  try {
    const protocol = new URL(value).protocol;
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}

const httpUrlSchema = z.string().refine(isHttpUrl, {
  message: "Use a complete URL beginning with http:// or https://.",
});

const emailSchema = z.email();

export interface SchemaResult {
  data: Record<string, unknown>;
  json: string;
  errors: Record<string, string>;
  isValid: boolean;
}

function clean(values: SchemaValues, key: string): string {
  return (values[key] ?? "").trim();
}

function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function isValidSearchTemplate(value: string): boolean {
  if (!value.includes("{search_term_string}")) return false;
  return httpUrlSchema.safeParse(value.replaceAll("{search_term_string}", "test")).success;
}

function validateField(field: FieldDefinition, value: string): string | undefined {
  if (field.required && !value) return `${field.label} is required.`;
  if (!value) return undefined;
  if (field.maxLength && value.length > field.maxLength) {
    return `${field.label} must be ${field.maxLength} characters or fewer.`;
  }

  if (["url", "urlList"].includes(field.kind)) {
    const urls = field.kind === "urlList" ? value.split(/\r?\n/).map((url) => url.trim()).filter(Boolean) : [value];
    if (urls.some((url) => !httpUrlSchema.safeParse(url).success)) {
      return field.kind === "urlList"
        ? "Enter one complete http:// or https:// URL per line."
        : "Enter a complete URL beginning with http:// or https://.";
    }
  }

  if (field.kind === "searchTemplate" && !isValidSearchTemplate(value)) {
    return "Enter a complete URL containing {search_term_string}.";
  }
  if (field.kind === "email" && !emailSchema.safeParse(value).success) {
    return "Enter a valid email address.";
  }
  if (field.kind === "date" && !isValidDate(value)) return "Enter a valid date.";

  if (field.kind === "number") {
    const number = Number(value);
    if (!Number.isFinite(number)) return `${field.label} must be a number.`;
    if (field.min !== undefined && number < field.min) return `${field.label} must be at least ${field.min}.`;
    if (field.max !== undefined && number > field.max) return `${field.label} must be ${field.max} or less.`;
  }

  return undefined;
}

function addIfPresent(target: Record<string, unknown>, key: string, value: string): void {
  if (value) target[key] = value;
}

function buildOrganization(values: SchemaValues): Record<string, unknown> {
  const data: Record<string, unknown> = { "@context": "https://schema.org", "@type": "Organization" };
  for (const key of ["name", "url", "logo", "description", "email", "telephone", "address"]) {
    addIfPresent(data, key, clean(values, key));
  }
  return data;
}

function buildLocalBusiness(values: SchemaValues): Record<string, unknown> {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": clean(values, "businessType") || "LocalBusiness",
  };
  for (const key of ["name", "url", "image", "telephone", "email"]) {
    addIfPresent(data, key, clean(values, key));
  }

  const address: Record<string, unknown> = { "@type": "PostalAddress" };
  for (const key of ["streetAddress", "addressLocality", "addressRegion", "postalCode", "addressCountry"]) {
    addIfPresent(address, key, clean(values, key));
  }
  if (Object.keys(address).length > 1) data["address"] = address;

  const latitude = clean(values, "latitude");
  const longitude = clean(values, "longitude");
  if (latitude && longitude && Number.isFinite(Number(latitude)) && Number.isFinite(Number(longitude))) {
    data["geo"] = { "@type": "GeoCoordinates", latitude: Number(latitude), longitude: Number(longitude) };
  }
  return data;
}

function buildProduct(values: SchemaValues): Record<string, unknown> {
  const data: Record<string, unknown> = { "@context": "https://schema.org", "@type": "Product" };
  for (const key of ["name", "description", "image", "url", "sku"]) addIfPresent(data, key, clean(values, key));
  const brand = clean(values, "brand");
  if (brand) data["brand"] = { "@type": "Brand", name: brand };

  const offer: Record<string, unknown> = { "@type": "Offer" };
  addIfPresent(offer, "url", clean(values, "url"));
  addIfPresent(offer, "priceCurrency", clean(values, "currency"));
  addIfPresent(offer, "availability", clean(values, "availability"));
  const price = clean(values, "price");
  if (price && Number.isFinite(Number(price))) offer["price"] = Number(price);
  if (Object.keys(offer).length > 1) data["offers"] = offer;
  return data;
}

function buildArticle(values: SchemaValues): Record<string, unknown> {
  const data: Record<string, unknown> = { "@context": "https://schema.org", "@type": "Article" };
  for (const key of ["headline", "description", "image", "datePublished", "dateModified", "mainEntityOfPage"]) {
    addIfPresent(data, key, clean(values, key));
  }

  const authorName = clean(values, "authorName");
  const authorUrl = clean(values, "authorUrl");
  if (authorName || authorUrl) {
    const author: Record<string, unknown> = { "@type": "Person" };
    addIfPresent(author, "name", authorName);
    addIfPresent(author, "url", authorUrl);
    data["author"] = author;
  }

  const publisherName = clean(values, "publisherName");
  const publisherLogo = clean(values, "publisherLogo");
  if (publisherName || publisherLogo) {
    const publisher: Record<string, unknown> = { "@type": "Organization" };
    addIfPresent(publisher, "name", publisherName);
    if (publisherLogo) publisher["logo"] = { "@type": "ImageObject", url: publisherLogo };
    data["publisher"] = publisher;
  }
  return data;
}

function buildBreadcrumbs(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => {
      const element: Record<string, unknown> = {
        "@type": "ListItem",
        position: index + 1,
        name: item.name.trim(),
      };
      if (item.item.trim()) element["item"] = item.item.trim();
      return element;
    }),
  };
}

function buildWebSite(values: SchemaValues): Record<string, unknown> {
  const data: Record<string, unknown> = { "@context": "https://schema.org", "@type": "WebSite" };
  for (const key of ["name", "url", "description"]) addIfPresent(data, key, clean(values, key));
  const searchTarget = clean(values, "searchActionTarget");
  if (searchTarget) {
    data["potentialAction"] = {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: searchTarget },
      "query-input": "required name=search_term_string",
    };
  }
  return data;
}

function buildPerson(values: SchemaValues): Record<string, unknown> {
  const data: Record<string, unknown> = { "@context": "https://schema.org", "@type": "Person" };
  for (const key of ["name", "url", "image", "jobTitle", "description", "email", "telephone"]) {
    addIfPresent(data, key, clean(values, key));
  }
  const worksFor = clean(values, "worksFor");
  if (worksFor) data["worksFor"] = { "@type": "Organization", name: worksFor };
  const sameAs = clean(values, "sameAs")
    .split(/\r?\n/)
    .map((url) => url.trim())
    .filter(Boolean);
  if (sameAs.length) data["sameAs"] = sameAs;
  return data;
}

function buildData(type: SchemaType, values: SchemaValues, breadcrumbs: BreadcrumbItem[]): Record<string, unknown> {
  switch (type) {
    case "Organization":
      return buildOrganization(values);
    case "LocalBusiness":
      return buildLocalBusiness(values);
    case "Product":
      return buildProduct(values);
    case "Article":
      return buildArticle(values);
    case "BreadcrumbList":
      return buildBreadcrumbs(breadcrumbs);
    case "WebSite":
      return buildWebSite(values);
    case "Person":
      return buildPerson(values);
  }
}

export function generateSchema(
  type: SchemaType,
  values: SchemaValues,
  breadcrumbs: BreadcrumbItem[] = [],
): SchemaResult {
  const errors: Record<string, string> = {};
  for (const field of SCHEMA_DEFINITIONS[type].fields) {
    const error = validateField(field, clean(values, field.key));
    if (error) errors[field.key] = error;
  }

  if (type === "LocalBusiness") {
    const latitude = clean(values, "latitude");
    const longitude = clean(values, "longitude");
    if (latitude && !longitude) errors["longitude"] = "Longitude is required when latitude is provided.";
    if (longitude && !latitude) errors["latitude"] = "Latitude is required when longitude is provided.";
  }

  if (type === "Article") {
    const published = clean(values, "datePublished");
    const modified = clean(values, "dateModified");
    if (!errors["datePublished"] && !errors["dateModified"] && published && modified && modified < published) {
      errors["dateModified"] = "Date modified cannot be earlier than date published.";
    }
  }

  if (type === "BreadcrumbList") {
    if (breadcrumbs.length < 2) errors["breadcrumbs"] = "Add at least two breadcrumb items.";
    breadcrumbs.forEach((item, index) => {
      const name = item.name.trim();
      const url = item.item.trim();
      if (!name) errors[`breadcrumb-${item.id}-name`] = `Page ${index + 1} name is required.`;
      if (!url) {
        errors[`breadcrumb-${item.id}-item`] = `Page ${index + 1} URL is required.`;
      } else if (!httpUrlSchema.safeParse(url).success) {
        errors[`breadcrumb-${item.id}-item`] = `Page ${index + 1} needs a complete http:// or https:// URL.`;
      }
    });
  }

  const data = buildData(type, values, breadcrumbs);
  return {
    data,
    json: JSON.stringify(data, null, 2),
    errors,
    isValid: Object.keys(errors).length === 0,
  };
}
