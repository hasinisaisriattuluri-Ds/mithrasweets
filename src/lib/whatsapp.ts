import { shop } from "./site-data";

/** Builds a WhatsApp chat link to the shop's (placeholder) number with a prefilled message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${shop.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const generalOrderLink = whatsappLink(
  `Hello ${shop.name}, I would like to place an order.`,
);

export function productOrderLink(productName: string): string {
  return whatsappLink(`Hello ${shop.name}, I would like to order ${productName}.`);
}
