
import emailjs from "@emailjs/browser";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/+$/, "") || "";

async function request(path, options = {}) {
  const response = await fetch(`${apiBaseUrl}/api${path}`, {
    ...options,
    headers: {
      Accept: "application/json",
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => null);

  if (!response.ok || data === null) {
    throw new Error(
      data?.message || "The server is unavailable. Please try again."
    );
  }

  return data;
}

// Existing product API functions
export const getProducts = (signal) =>
  request("/products", { signal });

export const getCategories = (signal) =>
  request("/categories", { signal });

export const getProduct = (slug, signal) =>
  request(`/products/${encodeURIComponent(slug)}`, { signal });

export const sendEnquiry = async ({ name, email, phone, product, message, website }) => {
  if (website?.trim()) {
    throw new Error("Unable to submit enquiry.");
  }

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

  if (!serviceId || !templateId || !publicKey) {
    throw new Error("The enquiry form is temporarily unavailable. Please use the company email address on this page.");
  }

  const templateParams = {
    name: name.trim(),
    email: email.trim(),
    phone: phone?.trim() || "Not provided",
    product: product?.trim() || "General enquiry",
    message: message.trim(),
  };

  try {
    await emailjs.send(serviceId, templateId, templateParams, { publicKey });
  } catch (error) {
    console.error("EmailJS enquiry failed", error?.status);
    throw new Error("Unable to send your enquiry. Please try again.");
  }
};
