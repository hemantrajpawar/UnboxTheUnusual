// Contact details. Leave a value empty ("") and that item is hidden everywhere on the site.
export const site = {
  name: "Unbox the Unusual",
  tagline: "Discover the Extraordinary.",
  email: "unboxtheunusual@gmail.com",
  whatsapp: "+917498172947", // digits with country code, e.g. "919876543210"
  phone: "+917498172947",
  instagram: "https://www.instagram.com/unbox_the_unusual",
  instagramHandle: "unboxtheunusual",
  address: "",
};

export const defaultMessage =
  "Hello Unbox the Unusual! I visited your website and would like to discuss your products and know more about your collection. Please share more details.";

export const productMessage = (name) =>
  `Hello Unbox the Unusual! I am interested in the ${name}. Please share more details about its variants and pricing.`;

export function waLink(message = defaultMessage) {
  const digits = (site.whatsapp || "").replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const mailLink = (subject = "Enquiry from website") =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;