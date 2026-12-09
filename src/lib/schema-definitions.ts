export type SchemaType =
  | "Organization"
  | "LocalBusiness"
  | "Product"
  | "Article"
  | "BreadcrumbList"
  | "WebSite"
  | "Person";

export type SchemaValues = Record<string, string>;

export interface BreadcrumbItem {
  id: number;
  name: string;
  item: string;
}

export type FieldKind =
  | "text"
  | "url"
  | "email"
  | "tel"
  | "number"
  | "date"
  | "textarea"
  | "select"
  | "urlList"
  | "searchTemplate";

export interface FieldOption {
  value: string;
  label: string;
}

export interface FieldDefinition {
  key: string;
  label: string;
  kind: FieldKind;
  required?: boolean;
  placeholder?: string;
  help?: string;
  full?: boolean;
  maxLength?: number;
  options?: FieldOption[];
  defaultValue?: string;
  min?: number;
  max?: number;
  step?: string;
}

export interface SchemaDefinition {
  type: SchemaType;
  label: string;
  description: string;
  fields: FieldDefinition[];
}

export const SCHEMA_OPTIONS: { value: SchemaType; label: string }[] = [
  { value: "Organization", label: "Organization" },
  { value: "LocalBusiness", label: "Local Business" },
  { value: "Product", label: "Product" },
  { value: "Article", label: "Article" },
  { value: "BreadcrumbList", label: "Breadcrumb List" },
  { value: "WebSite", label: "Website" },
  { value: "Person", label: "Person" },
];

const availabilityOptions: FieldOption[] = [
  { value: "https://schema.org/InStock", label: "In stock" },
  { value: "https://schema.org/OutOfStock", label: "Out of stock" },
  { value: "https://schema.org/PreOrder", label: "Pre-order" },
  { value: "https://schema.org/BackOrder", label: "Back order" },
  { value: "https://schema.org/LimitedAvailability", label: "Limited availability" },
  { value: "https://schema.org/SoldOut", label: "Sold out" },
  { value: "https://schema.org/Discontinued", label: "Discontinued" },
];

export const SCHEMA_DEFINITIONS: Record<SchemaType, SchemaDefinition> = {
  Organization: {
    type: "Organization",
    label: "Organization",
    description: "Describe your company or organization to search engines.",
    fields: [
      { key: "name", label: "Name", kind: "text", required: true, placeholder: "Acme Studio", maxLength: 200 },
      { key: "url", label: "Website URL", kind: "url", required: true, placeholder: "https://example.com" },
      { key: "logo", label: "Logo URL", kind: "url", placeholder: "https://example.com/logo.png" },
      { key: "email", label: "Email", kind: "email", placeholder: "hello@example.com", maxLength: 255 },
      { key: "telephone", label: "Telephone", kind: "tel", placeholder: "+1 555 123 4567", maxLength: 40 },
      { key: "description", label: "Description", kind: "textarea", full: true, placeholder: "A short description of your organization", maxLength: 1000 },
      { key: "address", label: "Address", kind: "textarea", full: true, placeholder: "123 Main Street, Springfield, IL 62701, US", maxLength: 500 },
    ],
  },
  LocalBusiness: {
    type: "LocalBusiness",
    label: "Local Business",
    description: "Help local customers find accurate business and location details.",
    fields: [
      { key: "name", label: "Business name", kind: "text", required: true, placeholder: "Northside Coffee", maxLength: 200 },
      {
        key: "businessType",
        label: "Business type",
        kind: "select",
        required: true,
        defaultValue: "LocalBusiness",
        options: [
          { value: "LocalBusiness", label: "Local Business" },
          { value: "Restaurant", label: "Restaurant" },
          { value: "Store", label: "Store" },
          { value: "CafeOrCoffeeShop", label: "Cafe or Coffee Shop" },
          { value: "Dentist", label: "Dentist" },
          { value: "LegalService", label: "Legal Service" },
          { value: "BeautySalon", label: "Beauty Salon" },
        ],
      },
      { key: "url", label: "Website URL", kind: "url", placeholder: "https://example.com" },
      { key: "image", label: "Image URL", kind: "url", placeholder: "https://example.com/storefront.jpg" },
      { key: "telephone", label: "Telephone", kind: "tel", placeholder: "+1 555 123 4567", maxLength: 40 },
      { key: "email", label: "Email", kind: "email", placeholder: "hello@example.com", maxLength: 255 },
      { key: "streetAddress", label: "Street address", kind: "text", required: true, full: true, placeholder: "123 Main Street", maxLength: 300 },
      { key: "addressLocality", label: "City", kind: "text", required: true, placeholder: "Springfield", maxLength: 100 },
      { key: "addressRegion", label: "State / region", kind: "text", placeholder: "IL", maxLength: 100 },
      { key: "postalCode", label: "Postal code", kind: "text", placeholder: "62701", maxLength: 20 },
      { key: "addressCountry", label: "Country", kind: "text", required: true, placeholder: "US", help: "Use a two-letter country code, such as US or GB.", maxLength: 2 },
      { key: "latitude", label: "Latitude", kind: "number", placeholder: "39.7817", min: -90, max: 90, step: "any" },
      { key: "longitude", label: "Longitude", kind: "number", placeholder: "-89.6501", min: -180, max: 180, step: "any" },
    ],
  },
  Product: {
    type: "Product",
    label: "Product",
    description: "Turn product details into rich-result-ready structured data.",
    fields: [
      { key: "name", label: "Product name", kind: "text", required: true, full: true, placeholder: "Everyday Canvas Backpack", maxLength: 200 },
      { key: "description", label: "Description", kind: "textarea", full: true, placeholder: "Describe the product and its key features", maxLength: 2000 },
      { key: "image", label: "Image URL", kind: "url", placeholder: "https://example.com/backpack.jpg" },
      { key: "url", label: "Product URL", kind: "url", placeholder: "https://example.com/products/backpack" },
      { key: "brand", label: "Brand", kind: "text", placeholder: "Acme Goods", maxLength: 200 },
      { key: "sku", label: "SKU", kind: "text", placeholder: "AG-BP-001", maxLength: 100 },
      {
        key: "currency",
        label: "Currency",
        kind: "select",
        required: true,
        defaultValue: "USD",
        options: [
          { value: "USD", label: "USD — US Dollar" },
          { value: "EUR", label: "EUR — Euro" },
          { value: "GBP", label: "GBP — British Pound" },
          { value: "CAD", label: "CAD — Canadian Dollar" },
          { value: "AUD", label: "AUD — Australian Dollar" },
          { value: "INR", label: "INR — Indian Rupee" },
        ],
      },
      { key: "price", label: "Price", kind: "number", required: true, placeholder: "79.00", min: 0, step: "0.01" },
      {
        key: "availability",
        label: "Availability",
        kind: "select",
        full: true,
        defaultValue: "https://schema.org/InStock",
        options: availabilityOptions,
      },
    ],
  },
  Article: {
    type: "Article",
    label: "Article",
    description: "Mark up articles with their author, publisher, and publishing dates.",
    fields: [
      { key: "headline", label: "Headline", kind: "text", required: true, full: true, placeholder: "A practical guide to structured data", help: "Keep headlines under 110 characters for best compatibility.", maxLength: 110 },
      { key: "description", label: "Description", kind: "textarea", full: true, placeholder: "A concise summary of the article", maxLength: 1000 },
      { key: "image", label: "Image URL", kind: "url", full: true, placeholder: "https://example.com/article-cover.jpg" },
      { key: "authorName", label: "Author name", kind: "text", required: true, placeholder: "Jordan Lee", maxLength: 200 },
      { key: "authorUrl", label: "Author URL", kind: "url", placeholder: "https://example.com/authors/jordan" },
      { key: "publisherName", label: "Publisher name", kind: "text", required: true, placeholder: "Acme Media", maxLength: 200 },
      { key: "publisherLogo", label: "Publisher logo URL", kind: "url", placeholder: "https://example.com/publisher-logo.png" },
      { key: "datePublished", label: "Date published", kind: "date", required: true },
      { key: "dateModified", label: "Date modified", kind: "date" },
      { key: "mainEntityOfPage", label: "Article URL", kind: "url", full: true, placeholder: "https://example.com/articles/structured-data" },
    ],
  },
  BreadcrumbList: {
    type: "BreadcrumbList",
    label: "Breadcrumb List",
    description: "Create an ordered trail that shows a page's position in your site.",
    fields: [],
  },
  WebSite: {
    type: "WebSite",
    label: "Website",
    description: "Identify your website and optionally describe its internal search.",
    fields: [
      { key: "name", label: "Website name", kind: "text", required: true, placeholder: "Acme Studio", maxLength: 200 },
      { key: "url", label: "Website URL", kind: "url", required: true, placeholder: "https://example.com" },
      { key: "description", label: "Description", kind: "textarea", full: true, placeholder: "What visitors can find on your website", maxLength: 1000 },
      {
        key: "searchActionTarget",
        label: "Search URL template",
        kind: "searchTemplate",
        full: true,
        placeholder: "https://example.com/search?q={search_term_string}",
        help: "Optional. Include {search_term_string} where the search query belongs.",
        maxLength: 500,
      },
    ],
  },
  Person: {
    type: "Person",
    label: "Person",
    description: "Create a clear profile for an author, founder, or professional.",
    fields: [
      { key: "name", label: "Name", kind: "text", required: true, placeholder: "Jordan Lee", maxLength: 200 },
      { key: "url", label: "Profile URL", kind: "url", placeholder: "https://example.com/jordan" },
      { key: "image", label: "Photo URL", kind: "url", placeholder: "https://example.com/jordan.jpg" },
      { key: "jobTitle", label: "Job title", kind: "text", placeholder: "SEO Consultant", maxLength: 200 },
      { key: "worksFor", label: "Works for", kind: "text", placeholder: "Acme Studio", maxLength: 200 },
      { key: "email", label: "Email", kind: "email", placeholder: "jordan@example.com", maxLength: 255 },
      { key: "telephone", label: "Telephone", kind: "tel", placeholder: "+1 555 123 4567", maxLength: 40 },
      { key: "description", label: "Description", kind: "textarea", full: true, placeholder: "A short professional biography", maxLength: 1000 },
      { key: "sameAs", label: "Social profile URLs", kind: "urlList", full: true, placeholder: "https://www.linkedin.com/in/jordan\nhttps://github.com/jordan", help: "Add one full URL per line.", maxLength: 2000 },
    ],
  },
};

export function emptyValues(type: SchemaType): SchemaValues {
  return Object.fromEntries(
    SCHEMA_DEFINITIONS[type].fields.map((field) => [field.key, field.defaultValue ?? ""]),
  );
}

export function createInitialValues(): Record<SchemaType, SchemaValues> {
  return {
    Organization: emptyValues("Organization"),
    LocalBusiness: emptyValues("LocalBusiness"),
    Product: emptyValues("Product"),
    Article: emptyValues("Article"),
    BreadcrumbList: {},
    WebSite: emptyValues("WebSite"),
    Person: emptyValues("Person"),
  };
}

export function createBreadcrumbs(): BreadcrumbItem[] {
  return [
    { id: 1, name: "", item: "" },
    { id: 2, name: "", item: "" },
  ];
}
