export function validateEnquiry(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return { error: 'Invalid enquiry.' };
  const limits = { name: [2,100], email: [3,200], phone: [0,30], product: [0,100], message: [5,2000] };
  const data = {};
  if (body.website !== undefined && body.website !== '') return { error: 'Your message could not be verified. Please try again.' };
  if (!Number.isFinite(body.elapsedMs) || body.elapsedMs < 2500) return { error: 'Please take a moment to complete the form and try again.' };
  for (const [key, [min,max]] of Object.entries(limits)) {
    const value = body[key] === undefined && min === 0 ? '' : body[key];
    if (typeof value !== 'string' || value.trim().length < min || value.trim().length > max) return { error: `Please enter a valid ${key}.` };
    data[key] = value.trim();
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return { error: 'Please enter a valid email address.' };
  if (data.phone && !/^[+\d][\d\s-]{6,17}$/.test(data.phone)) return { error: 'Please enter a valid phone number.' };
  return { data };
}
