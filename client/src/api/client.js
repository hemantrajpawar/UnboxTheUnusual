async function request(path, options = {}) {
  const response = await fetch(`/api${path}`, { ...options, headers: { Accept: 'application/json', ...options.headers } });
  const data = await response.json().catch(() => null);
  if (!response.ok || data === null) throw new Error(data?.message || 'The server is unavailable. Please try again.');
  return data;
}
export const getProducts = (signal) => request('/products', { signal });
export const getCategories = (signal) => request('/categories', { signal });
export const getProduct = (slug, signal) => request(`/products/${encodeURIComponent(slug)}`, { signal });
export const sendEnquiry = (data) => request('/enquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
