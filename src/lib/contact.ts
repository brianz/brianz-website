// The address is assembled only in the browser, at click time, so it never
// appears as text in the HTML that scrapers read.
const codes = [109, 111, 99, 46, 108, 105, 97, 109, 103, 64, 122, 110, 97, 105, 114, 98];

export function emailAddress(): string {
  return String.fromCharCode(...codes.slice().reverse());
}

export type Intent = 'speak' | 'advise' | 'hello';

const subjects: Record<Intent, string> = {
  speak: 'Speaking invitation',
  advise: 'Advisory conversation',
  hello: 'Hello from brianz.bz',
};

export function mailto(intent: Intent): string {
  return `mailto:${emailAddress()}?subject=${encodeURIComponent(subjects[intent])}`;
}
