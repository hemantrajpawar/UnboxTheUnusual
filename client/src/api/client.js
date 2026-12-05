
import emailjs from "@emailjs/browser";

async function request(path, options = {}) {
  const response = await fetch(`/api${path}`, {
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

// EmailJS enquiry function
export const sendEnquiry = async (values) => {
  if (values.website?.trim()) {
    throw new Error("Unable to submit enquiry.");
  }

  const templateParams = {
    name: values.name,
    email: values.email,
    phone: values.phone || "Not provided",
    product: values.product || "General enquiry",
    message: values.message,
  };

  try {
    return await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      templateParams,
      {
        publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      }
    );
  } catch (error) {
    console.error("EmailJS error:", error);
    throw new Error("Unable to send your enquiry. Please try again.");
  }
};
